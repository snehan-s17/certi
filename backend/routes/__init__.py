# routes/__init__.py
from routes.auth_routes import auth_bp
from routes.user_routes import user_bp
from routes.verify_routes import verify_bp

__all__ = ["auth_bp", "user_bp", "verify_bp"]
