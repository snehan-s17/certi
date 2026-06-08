from datetime import timezone
from flask_jwt_extended import (
    create_access_token,
    decode_token,
    get_jwt_identity,
)
from flask_jwt_extended.exceptions import JWTExtendedException


def generate_token(identity: str | int) -> str:
    """
    Generate a JWT access token for the given user identity (user id as string).
    Token expiry is driven by JWT_ACCESS_TOKEN_EXPIRES in config.
    """
    return create_access_token(identity=str(identity))


def get_current_user_id() -> int | None:
    """
    Extract and return the current user's ID (int) from the active JWT context.
    Returns None if the identity cannot be resolved.
    """
    try:
        identity = get_jwt_identity()
        return int(identity) if identity is not None else None
    except (ValueError, TypeError):
        return None


def safe_decode_token(raw_token: str) -> dict | None:
    """
    Safely decode a raw JWT string without raising on error.
    Returns the payload dict or None on failure.
    """
    try:
        return decode_token(raw_token)
    except JWTExtendedException:
        return None
