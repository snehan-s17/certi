"""
verification_service.py — Certificate verification business logic.

Currently implements a rule-based heuristic engine.
Replace / extend the `analyse_certificate()` function when the real AI model
is wired in (Part 2 of the backend build).
"""
import os
import json
import uuid
from datetime import datetime, timezone

from extensions import db
from models.certificate_model import Certificate
from models.user_model import User


# ── Allowed file extensions ────────────────────────────────────────────────────
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "webp", "pdf"}


def allowed_file(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


# ── Heuristic AI stub ─────────────────────────────────────────────────────────
def analyse_certificate(file_path: str, file_type: str) -> dict:
    """
    Placeholder analysis engine.

    Returns a structured result dict:
    {
        "status":           "verified" | "suspicious" | "forged",
        "confidence_score": float (0.0–1.0),
        "indicators":       list[str],
        "notes":            str,
    }

    TODO: Replace with actual AI/ML model call in Part 2.
    """
    indicators = []
    score = 0.95  # default — looks clean

    # Basic heuristic: file-size sanity (too small → suspicious)
    try:
        size = os.path.getsize(file_path)
        if size < 5_000:  # < 5 KB
            indicators.append("File size unusually small — possible placeholder.")
            score -= 0.30
        elif size > 10_000_000:  # > 10 MB
            indicators.append("File size unusually large.")
            score -= 0.05
    except OSError:
        indicators.append("Could not read file from disk.")
        score -= 0.20

    # Clamp score
    score = round(max(0.0, min(1.0, score)), 4)

    if score >= 0.80:
        status = Certificate.STATUS_VERIFIED
        notes = "Certificate passed initial integrity checks."
    elif score >= 0.50:
        status = Certificate.STATUS_SUSPICIOUS
        notes = "Certificate raised some concerns — manual review recommended."
    else:
        status = Certificate.STATUS_FORGED
        notes = "Certificate failed integrity checks — likely forged or tampered."

    return {
        "status": status,
        "confidence_score": score,
        "indicators": indicators,
        "notes": notes,
    }


# ── Upload + verify ────────────────────────────────────────────────────────────
def upload_and_verify(
    user: User,
    file,
    form_data: dict,
    upload_folder: str,
) -> tuple[dict, int]:
    """
    Save an uploaded file and run verification analysis.

    Args:
        user:          Authenticated User ORM instance.
        file:          Werkzeug FileStorage object from request.files.
        form_data:     dict from request.form.
        upload_folder: Absolute path to uploads directory.

    Returns:
        (response_dict, http_status_code)
    """
    if not file or file.filename == "":
        return {"error": "No file provided."}, 400

    if not allowed_file(file.filename):
        return {
            "error": f"File type not allowed. Supported: {', '.join(ALLOWED_EXTENSIONS)}"
        }, 415

    # Build a unique filename to avoid collisions
    ext = file.filename.rsplit(".", 1)[1].lower()
    unique_name = f"{uuid.uuid4().hex}_{file.filename}"
    save_path = os.path.join(upload_folder, unique_name)

    os.makedirs(upload_folder, exist_ok=True)
    file.save(save_path)

    file_size = os.path.getsize(save_path)
    file_type = "pdf" if ext == "pdf" else "image"

    # Run heuristic / AI analysis
    result = analyse_certificate(save_path, file_type)

    # Persist certificate record
    cert = Certificate(
        user_id=user.id,
        certificate_name=form_data.get("certificate_name", file.filename),
        issuing_organization=form_data.get("issuing_organization"),
        recipient_name=form_data.get("recipient_name"),
        issue_date=form_data.get("issue_date"),
        certificate_id=form_data.get("certificate_id"),
        file_path=save_path,
        file_name=unique_name,
        file_size=file_size,
        file_type=file_type,
        verification_status=result["status"],
        confidence_score=result["confidence_score"],
        forgery_indicators=json.dumps(result["indicators"]),
        ai_analysis_notes=result["notes"],
        verified_at=datetime.now(timezone.utc),
    )
    db.session.add(cert)
    db.session.commit()

    return {
        "message": "Certificate uploaded and analysed successfully.",
        "certificate": cert.to_dict(),
        "analysis": {
            "status": result["status"],
            "confidence_score": result["confidence_score"],
            "indicators": result["indicators"],
            "notes": result["notes"],
        },
    }, 200


# ── History ────────────────────────────────────────────────────────────────────
def get_user_certificates(user_id: int) -> tuple[dict, int]:
    certs = (
        Certificate.query.filter_by(user_id=user_id)
        .order_by(Certificate.uploaded_at.desc())
        .all()
    )
    return {
        "certificates": [c.to_dict() for c in certs],
        "total": len(certs),
    }, 200


def get_certificate_by_id(cert_id: int, user_id: int) -> tuple[dict, int]:
    cert = Certificate.query.filter_by(id=cert_id, user_id=user_id).first()
    if not cert:
        return {"error": "Certificate not found."}, 404
    return {"certificate": cert.to_dict()}, 200


def delete_certificate(cert_id: int, user_id: int) -> tuple[dict, int]:
    cert = Certificate.query.filter_by(id=cert_id, user_id=user_id).first()
    if not cert:
        return {"error": "Certificate not found."}, 404

    # Remove file from disk
    if cert.file_path and os.path.exists(cert.file_path):
        try:
            os.remove(cert.file_path)
        except OSError:
            pass  # log in production

    db.session.delete(cert)
    db.session.commit()
    return {"message": "Certificate deleted successfully."}, 200
