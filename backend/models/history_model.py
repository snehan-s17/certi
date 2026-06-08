from datetime import datetime, timezone
from extensions import db


class VerificationHistory(db.Model):
    """
    VerificationHistory — audit log of every verification event for a certificate.
    Multiple entries per certificate are possible (re-verification support).
    """

    __tablename__ = "verification_history"

    id                  = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id             = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    certificate_id      = db.Column(db.Integer, db.ForeignKey("certificates.id"), nullable=False, index=True)

    # Results snapshot (duplicated here so history is preserved if cert is deleted)
    certificate_name    = db.Column(db.String(300), nullable=True)
    verification_result = db.Column(db.String(20),  nullable=False)   # authentic | suspicious | forged
    confidence_score    = db.Column(db.Float,        nullable=True)
    ai_summary          = db.Column(db.Text,         nullable=True)
    suspicious_reason   = db.Column(db.Text,         nullable=True)

    verification_date   = db.Column(
        db.DateTime,
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    # ── Serialization ──────────────────────────────────────────────────────────
    def to_dict(self) -> dict:
        return {
            "id":                  self.id,
            "user_id":             self.user_id,
            "certificate_id":      self.certificate_id,
            "certificate_name":    self.certificate_name,
            "verification_result": self.verification_result,
            "confidence_score":    self.confidence_score,
            "ai_summary":          self.ai_summary,
            "suspicious_reason":   self.suspicious_reason,
            "verification_date":   (
                self.verification_date.isoformat() if self.verification_date else None
            ),
        }

    def __repr__(self):
        return (
            f"<VerificationHistory id={self.id} cert_id={self.certificate_id}"
            f" result={self.verification_result}>"
        )
