from datetime import datetime, timezone
import bcrypt
from extensions import db


class User(db.Model):
    """
    User database model for CertiGuard AI.
    Stores authentication credentials and profile information.
    """

    __tablename__ = "users"

    # ── Primary Fields ─────────────────────────────────────────────────────────
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    full_name = db.Column(db.String(150), nullable=False)
    username = db.Column(db.String(80), unique=True, nullable=False, index=True)
    email = db.Column(db.String(200), unique=True, nullable=False, index=True)
    phone = db.Column(db.String(20), nullable=True)
    password_hash = db.Column(db.String(255), nullable=False)
    institution = db.Column(db.String(200), nullable=True)
    profile_image = db.Column(db.String(500), nullable=True)
    created_at = db.Column(
        db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False
    )
    updated_at = db.Column(
        db.DateTime,
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    # ── Relationships ──────────────────────────────────────────────────────────
    certificates = db.relationship(
        "Certificate", backref="owner", lazy=True, cascade="all, delete-orphan"
    )

    # ── Password Helpers ───────────────────────────────────────────────────────
    def set_password(self, plain_password: str) -> None:
        """Hash and store password using bcrypt."""
        salt = bcrypt.gensalt(rounds=12)
        self.password_hash = bcrypt.hashpw(
            plain_password.encode("utf-8"), salt
        ).decode("utf-8")

    def check_password(self, plain_password: str) -> bool:
        """Verify plain password against stored hash."""
        return bcrypt.checkpw(
            plain_password.encode("utf-8"),
            self.password_hash.encode("utf-8"),
        )

    # ── Serialization ─────────────────────────────────────────────────────────
    def to_dict(self, include_private: bool = False) -> dict:
        """Serialize user to dictionary for API responses."""
        data = {
            "id": self.id,
            "full_name": self.full_name,
            "username": self.username,
            "email": self.email,
            "phone": self.phone,
            "institution": self.institution,
            "profile_image": self.profile_image,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }
        return data

    def __repr__(self) -> str:
        return f"<User id={self.id} username={self.username} email={self.email}>"
