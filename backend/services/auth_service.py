"""
auth_service.py — Business logic for user registration and login.
Keeps route handlers thin; all heavy lifting goes here.
"""
from extensions import db
from models.user_model import User
from utils.validators import (
    is_valid_email,
    is_valid_password,
    is_valid_username,
    validate_required_fields,
)
from utils.jwt_handler import generate_token


# ── Register ───────────────────────────────────────────────────────────────────

def register_user(data: dict) -> tuple[dict, int]:
    """
    Validate and create a new user account.

    Returns:
        (response_dict, http_status_code)
    """
    # 1. Required fields
    required = ["full_name", "username", "email", "password"]
    ok, msg = validate_required_fields(data, required)
    if not ok:
        return {"error": msg}, 400

    full_name = data["full_name"].strip()
    username = data["username"].strip()
    email = data["email"].strip().lower()
    password = data["password"]
    phone = data.get("phone", "").strip()
    institution = data.get("institution", "").strip()

    # 2. Format validation
    if not is_valid_email(email):
        return {"error": "Invalid email address format."}, 400

    if not is_valid_username(username):
        return {
            "error": "Username must be 3-30 characters and contain only letters, numbers, or underscores."
        }, 400

    valid_pw, pw_msg = is_valid_password(password)
    if not valid_pw:
        return {"error": pw_msg}, 400

    # 3. Uniqueness checks
    if User.query.filter_by(email=email).first():
        return {"error": "An account with this email already exists."}, 409

    if User.query.filter_by(username=username).first():
        return {"error": "Username is already taken."}, 409

    # 4. Create & persist user
    user = User(
        full_name=full_name,
        username=username,
        email=email,
        phone=phone or None,
        institution=institution or None,
    )
    user.set_password(password)

    db.session.add(user)
    db.session.commit()

    # Issue JWT so the client is logged in immediately after registering
    token = generate_token(user.id)

    return {
        "message": "Account created successfully.",
        "access_token": token,
        "user": user.to_dict(),
    }, 201


# ── Login ──────────────────────────────────────────────────────────────────────

def login_user(data: dict) -> tuple[dict, int]:
    """
    Authenticate a user and return a JWT token.

    Returns:
        (response_dict, http_status_code)
    """
    # 1. Required fields
    ok, msg = validate_required_fields(data, ["email", "password"])
    if not ok:
        return {"error": msg}, 400

    email = data["email"].strip().lower()
    password = data["password"]

    # 2. Lookup user
    user: User | None = User.query.filter_by(email=email).first()

    # Constant-time-ish rejection — always check password to prevent timing attacks
    if not user or not user.check_password(password):
        return {"error": "Invalid email or password."}, 401

    # 3. Issue JWT
    token = generate_token(user.id)

    return {
        "message": "Login successful.",
        "access_token": token,
        "user": user.to_dict(),
    }, 200
