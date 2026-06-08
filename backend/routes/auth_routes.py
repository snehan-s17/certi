"""
auth_routes.py — Authentication endpoints.

POST /api/auth/register  → Create new account
POST /api/auth/login     → Login and receive JWT token
"""
from flask import Blueprint, request, jsonify
from services.auth_service import register_user, login_user

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.route("/register", methods=["POST"])
def register():
    """
    Register a new user account.

    Body (JSON):
        full_name, username, email, password, phone (opt), institution (opt)
    """
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400

    response, status = register_user(data)
    return jsonify(response), status


@auth_bp.route("/login", methods=["POST"])
def login():
    """
    Authenticate a user and return a JWT token.

    Body (JSON):
        email, password
    """
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400

    response, status = login_user(data)
    return jsonify(response), status


@auth_bp.route("/health", methods=["GET"])
def health():
    """Simple health-check endpoint — no auth required."""
    return jsonify({"status": "ok", "service": "CertiGuard AI Auth"}), 200
