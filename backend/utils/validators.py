import re


# ── Email ──────────────────────────────────────────────────────────────────────
EMAIL_REGEX = re.compile(r"^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$")


def is_valid_email(email: str) -> bool:
    """Return True if email matches RFC-like pattern."""
    return bool(EMAIL_REGEX.match(email.strip()))


# ── Password ───────────────────────────────────────────────────────────────────
def is_valid_password(password: str) -> tuple[bool, str]:
    """
    Validate password strength.
    Returns (True, '') on success, (False, reason) on failure.
    """
    if len(password) < 8:
        return False, "Password must be at least 8 characters long."
    if not re.search(r"[A-Z]", password):
        return False, "Password must contain at least one uppercase letter."
    if not re.search(r"[0-9]", password):
        return False, "Password must contain at least one digit."
    return True, ""


# ── Phone ──────────────────────────────────────────────────────────────────────
PHONE_REGEX = re.compile(r"^\+?[0-9\s\-().]{7,20}$")


def is_valid_phone(phone: str) -> bool:
    """Return True if phone looks valid (international-friendly)."""
    return bool(PHONE_REGEX.match(phone.strip()))


# ── Username ───────────────────────────────────────────────────────────────────
USERNAME_REGEX = re.compile(r"^[a-zA-Z0-9_]{3,30}$")


def is_valid_username(username: str) -> bool:
    """Alphanumeric + underscore, 3-30 characters."""
    return bool(USERNAME_REGEX.match(username.strip()))


# ── Required Fields ────────────────────────────────────────────────────────────
def validate_required_fields(data: dict, fields: list) -> tuple[bool, str]:
    """
    Check that all required keys are present and non-empty in data dict.
    Returns (True, '') or (False, 'Missing field: <name>').
    """
    for field in fields:
        value = data.get(field)
        if value is None or str(value).strip() == "":
            return False, f"Missing or empty field: '{field}'"
    return True, ""
