"""
user_routes.py — User profile endpoints (all JWT-protected).

GET  /api/user/profile  → Fetch current user profile
PUT  /api/user/profile  → Update current user profile
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required

from extensions import db
from models.user_model import User
from utils.jwt_handler import get_current_user_id
from utils.validators import is_valid_phone, is_valid_username

user_bp = Blueprint("user", __name__, url_prefix="/api/user")


# ── GET Profile ────────────────────────────────────────────────────────────────
@user_bp.route("/profile", methods=["GET"])
@jwt_required()
def get_profile():
    """Return the authenticated user's profile."""
    user_id = get_current_user_id()
    user: User | None = User.query.get(user_id)

    if not user:
        return jsonify({"error": "User not found."}), 404

    return jsonify({"user": user.to_dict()}), 200


# ── PUT Profile ────────────────────────────────────────────────────────────────
@user_bp.route("/profile", methods=["PUT"])
@jwt_required()
def update_profile():
    """
    Update mutable profile fields.

    Allowed fields: full_name, username, phone, institution, profile_image
    """
    user_id = get_current_user_id()
    user: User | None = User.query.get(user_id)

    if not user:
        return jsonify({"error": "User not found."}), 404

    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400

    # ── Validate and apply changes ─────────────────────────────────────────────
    errors = []

    if "full_name" in data:
        val = str(data["full_name"]).strip()
        if not val:
            errors.append("full_name cannot be empty.")
        else:
            user.full_name = val

    if "username" in data:
        val = str(data["username"]).strip()
        if not is_valid_username(val):
            errors.append(
                "Username must be 3-30 characters (letters, digits, underscores only)."
            )
        elif User.query.filter(User.username == val, User.id != user_id).first():
            errors.append("Username is already taken.")
        else:
            user.username = val

    if "phone" in data:
        val = str(data["phone"]).strip()
        if val and not is_valid_phone(val):
            errors.append("Invalid phone number format.")
        else:
            user.phone = val or None

    if "institution" in data:
        user.institution = str(data["institution"]).strip() or None

    if "profile_image" in data:
        user.profile_image = str(data["profile_image"]).strip() or None

    if errors:
        return jsonify({"error": "; ".join(errors)}), 400

    db.session.commit()
    return jsonify({"message": "Profile updated successfully.", "user": user.to_dict()}), 200


# ── DELETE Account ─────────────────────────────────────────────────────────────
@user_bp.route("/account", methods=["DELETE"])
@jwt_required()
def delete_account():
    """Permanently delete the authenticated user's account and all certificates."""
    user_id = get_current_user_id()
    user: User | None = User.query.get(user_id)

    if not user:
        return jsonify({"error": "User not found."}), 404

    db.session.delete(user)
    db.session.commit()
    return jsonify({"message": "Account deleted successfully."}), 200
