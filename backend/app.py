"""
app.py — CertiGuard AI Backend entry point.

Factory pattern: create_app() builds and configures the Flask application.
Run directly for development:  python app.py
"""
import os
from flask import Flask, jsonify
from flask_jwt_extended.exceptions import JWTExtendedException
from jwt.exceptions import PyJWTError

from config import get_config
from extensions import db, jwt, cors
from routes.auth_routes import auth_bp
from routes.user_routes import user_bp
from routes.verify_routes import verify_bp
from routes.certificate_routes import cert_bp
from routes.history_routes import history_bp
from routes.chat_routes import chat_bp


# ── App Factory ────────────────────────────────────────────────────────────────

def create_app() -> Flask:
    app = Flask(__name__)

    # ── Load config ────────────────────────────────────────────────────────────
    cfg = get_config()
    app.config.from_object(cfg)

    # ── Ensure required directories exist BEFORE SQLAlchemy connects ───────────
    BASE_DIR = os.path.abspath(os.path.dirname(__file__))
    db_dir = os.path.join(BASE_DIR, "database")
    uploads_dir = os.path.join(BASE_DIR, "uploads")
    os.makedirs(db_dir, exist_ok=True)
    os.makedirs(uploads_dir, exist_ok=True)

    # Override DB URI to use absolute path (avoids CWD-relative issues)
    app.config["SQLALCHEMY_DATABASE_URI"] = (
        f"sqlite:///{os.path.join(db_dir, 'database.db')}"
    )
    app.config["UPLOAD_FOLDER"] = uploads_dir

    # ── Init extensions ────────────────────────────────────────────────────────
    db.init_app(app)
    jwt.init_app(app)
    cors.init_app(
        app,
        resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}},
        supports_credentials=True,
    )

    # ── Register blueprints ────────────────────────────────────────────────────
    app.register_blueprint(auth_bp)
    app.register_blueprint(user_bp)
    app.register_blueprint(verify_bp)
    app.register_blueprint(cert_bp)
    app.register_blueprint(history_bp)
    app.register_blueprint(chat_bp)

    # ── Create database tables ─────────────────────────────────────────────────
    with app.app_context():
        # Import models so SQLAlchemy sees them before create_all()
        from models.user_model import User                    # noqa: F401
        from models.certificate_model import Certificate      # noqa: F401
        from models.history_model import VerificationHistory  # noqa: F401
        db.create_all()
        print("[OK] Database tables initialised (users, certificates, verification_history).")

    # ── Global error handlers ──────────────────────────────────────────────────

    @app.errorhandler(400)
    def bad_request(e):
        return jsonify({"error": "Bad request.", "detail": str(e)}), 400

    @app.errorhandler(401)
    def unauthorized(e):
        return jsonify({"error": "Unauthorised. Please log in."}), 401

    @app.errorhandler(403)
    def forbidden(e):
        return jsonify({"error": "Forbidden. You do not have access."}), 403

    @app.errorhandler(404)
    def not_found(e):
        return jsonify({"error": "Resource not found."}), 404

    @app.errorhandler(405)
    def method_not_allowed(e):
        return jsonify({"error": "HTTP method not allowed on this endpoint."}), 405

    @app.errorhandler(413)
    def payload_too_large(e):
        return jsonify({"error": "File too large. Maximum size is 16 MB."}), 413

    @app.errorhandler(500)
    def internal_error(e):
        return jsonify({"error": "Internal server error.", "detail": str(e)}), 500

    @app.errorhandler(JWTExtendedException)
    def handle_jwt_error(e):
        return jsonify({"error": "Token is invalid or expired. Please log in again."}), 401

    @app.errorhandler(PyJWTError)
    def handle_pyjwt_error(e):
        return jsonify({"error": "Token error. Please log in again."}), 401

    # ── JWT error callbacks ────────────────────────────────────────────────────

    @jwt.unauthorized_loader
    def missing_token_callback(reason):
        return jsonify({
            "error": "Authorisation token is missing.",
            "detail": reason,
        }), 401

    @jwt.invalid_token_loader
    def invalid_token_callback(reason):
        return jsonify({
            "error": "Token is invalid.",
            "detail": reason,
        }), 401

    @jwt.expired_token_loader
    def expired_token_callback(jwt_header, jwt_payload):
        return jsonify({"error": "Token has expired. Please log in again."}), 401

    @jwt.revoked_token_loader
    def revoked_token_callback(jwt_header, jwt_payload):
        return jsonify({"error": "Token has been revoked."}), 401

    # ── Root health check ──────────────────────────────────────────────────────

    @app.route("/", methods=["GET"])
    def root():
        return jsonify({
            "service": "CertiGuard AI Backend",
            "version": "2.0.0",
            "status": "running",
            "docs": {
                "auth":         "/api/auth/register | /api/auth/login",
                "user":         "/api/user/profile",
                "certificates": "/api/certificates/upload | /api/certificates",
                "history":      "/api/history | /api/history/stats",
                "chat":         "/api/chat",
            },
        }), 200

    return app


# ── Dev entrypoint ─────────────────────────────────────────────────────────────

if __name__ == "__main__":
    application = create_app()
    port = int(os.getenv("PORT", 5000))
    print(f"\n[START] CertiGuard AI Backend running on http://127.0.0.1:{port}\n")
    application.run(host="0.0.0.0", port=port, debug=True)
