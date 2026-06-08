from datetime import datetime, timezone
import json
from extensions import db


class Certificate(db.Model):
    """
    Certificate — stores uploaded certificate files and their AI analysis results.
    Replaces the minimal version from Part 1 with full field coverage.
    """

    __tablename__ = "certificates"

    # ── Status constants ───────────────────────────────────────────────────────
    STATUS_PENDING     = "pending"
    STATUS_AUTHENTIC   = "authentic"
    STATUS_SUSPICIOUS  = "suspicious"
    STATUS_FORGED      = "forged"

    # ── QR constants ───────────────────────────────────────────────────────────
    QR_FOUND    = "found"
    QR_NOT_FOUND = "not_found"
    QR_INVALID  = "invalid"

    # ── Columns ────────────────────────────────────────────────────────────────
    id                  = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id             = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)

    # File info
    certificate_name    = db.Column(db.String(300), nullable=False)
    file_name           = db.Column(db.String(300), nullable=False)
    file_path           = db.Column(db.String(600), nullable=False)
    file_type           = db.Column(db.String(20),  nullable=False)   # pdf | image
    file_size           = db.Column(db.Integer,      nullable=True)    # bytes

    # Metadata (optional, provided by user or extracted)
    issuing_organization = db.Column(db.String(300), nullable=True)
    recipient_name       = db.Column(db.String(200), nullable=True)
    issue_date           = db.Column(db.String(50),  nullable=True)
    certificate_id_field = db.Column(db.String(200), nullable=True)

    # AI results
    verification_status = db.Column(db.String(20),  default=STATUS_PENDING, nullable=False)
    confidence_score    = db.Column(db.Float,        nullable=True)   # 0.0 – 1.0
    ai_summary          = db.Column(db.Text,         nullable=True)
    suspicious_reason   = db.Column(db.Text,         nullable=True)   # JSON list
    qr_status           = db.Column(db.String(20),   nullable=True)

    # Timestamps
    upload_date         = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
    verified_at         = db.Column(db.DateTime, nullable=True)

    # ── Relationships ──────────────────────────────────────────────────────────
    history_entries = db.relationship(
        "VerificationHistory",
        backref="certificate",
        lazy=True,
        cascade="all, delete-orphan",
    )

    # ── Helpers ────────────────────────────────────────────────────────────────
    def get_suspicious_reasons(self) -> list:
        if self.suspicious_reason:
            try:
                return json.loads(self.suspicious_reason)
            except (ValueError, TypeError):
                return [self.suspicious_reason]
        return []

    def to_dict(self, include_path: bool = False) -> dict:
        data = {
            "id":                   self.id,
            "user_id":              self.user_id,
            "certificate_name":     self.certificate_name,
            "file_name":            self.file_name,
            "file_type":            self.file_type,
            "file_size":            self.file_size,
            "issuing_organization": self.issuing_organization,
            "recipient_name":       self.recipient_name,
            "issue_date":           self.issue_date,
            "certificate_id_field": self.certificate_id_field,
            "verification_status":  self.verification_status,
            "confidence_score":     self.confidence_score,
            "ai_summary":           self.ai_summary,
            "suspicious_reason":    self.get_suspicious_reasons(),
            "qr_status":            self.qr_status,
            "upload_date":          self.upload_date.isoformat() if self.upload_date else None,
            "verified_at":          self.verified_at.isoformat() if self.verified_at else None,
        }
        if include_path:
            data["file_path"] = self.file_path
        return data

    def __repr__(self):
        return f"<Certificate id={self.id} name={self.certificate_name} status={self.verification_status}>"
