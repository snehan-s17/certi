"""
upload_service.py — Secure file upload + AI verification engine.

Handles:
  - File validation (type, size)
  - Secure storage under uploads/certificates/<user_id>/
  - Heuristic AI analysis (replace analyse_image / analyse_pdf with real model in Part 3)
  - Persisting Certificate + VerificationHistory records
"""
import os
import json
import uuid
from datetime import datetime, timezone

from werkzeug.utils import secure_filename
from werkzeug.datastructures import FileStorage

from extensions import db
from models.certificate_model import Certificate
from models.history_model import VerificationHistory

# ── Constants ─────────────────────────────────────────────────────────────────
ALLOWED_EXTENSIONS = {"pdf", "jpg", "jpeg", "png"}
MAX_FILE_BYTES = 16 * 1024 * 1024  # 16 MB


def _ext(filename: str) -> str:
    """Return lowercase file extension without dot."""
    return filename.rsplit(".", 1)[-1].lower() if "." in filename else ""


def _allowed(filename: str) -> bool:
    return _ext(filename) in ALLOWED_EXTENSIONS


def _user_cert_dir(base_upload: str, user_id: int) -> str:
    """Return (and create) a per-user certificates subdirectory."""
    path = os.path.join(base_upload, "certificates", str(user_id))
    os.makedirs(path, exist_ok=True)
    return path


# ── Heuristic AI engine ────────────────────────────────────────────────────────

def _analyse(file_path: str, file_type: str) -> dict:
    """
    Real AI verification engine using OCR, QR detection, and Metadata analysis.
    """
    from services.ocr_service import extract_text
    from services.qr_service import detect_qr
    from services.metadata_service import analyze_metadata
    from services.ai_verification_service import verify_certificate

    ocr_result = extract_text(file_path)
    qr_result = detect_qr(file_path)
    metadata_result = analyze_metadata(file_path)

    verification_result = verify_certificate(ocr_result, qr_result, metadata_result)

    # Normalize result to lowercase DB status constants
    raw_result = verification_result["result"].upper()
    if raw_result == "AUTHENTIC":
        status = Certificate.STATUS_AUTHENTIC
    elif raw_result == "NEEDS REVIEW":
        status = Certificate.STATUS_SUSPICIOUS
    else:
        status = Certificate.STATUS_FORGED

    # AI service returns 0-100; model stores 0.0-1.0
    score = round(verification_result["confidence"] / 100.0, 4)
    summary = verification_result["summary"]
    qr_status = Certificate.QR_FOUND if qr_result.get("qr_found") else Certificate.QR_NOT_FOUND
    reasons = []

    return {
        "status": status,
        "confidence_score": score,
        "ai_summary": summary,
        "suspicious_reasons": reasons,
        "qr_status": qr_status,
    }


# ── Public API ─────────────────────────────────────────────────────────────────

def upload_certificate(
    user_id: int,
    file: FileStorage,
    form: dict,
    upload_folder: str,
) -> tuple[dict, int]:
    """
    Validate, save, analyse a certificate upload and persist the result.

    Args:
        user_id       : ID of the authenticated user.
        file          : Werkzeug FileStorage from request.files['file'].
        form          : dict from request.form.
        upload_folder : Absolute path to the uploads root directory.

    Returns:
        (response_dict, http_status_code)
    """
    if not file or not file.filename:
        return {"error": "No file provided."}, 400

    if not _allowed(file.filename):
        return {
            "error": f"Unsupported file type. Allowed: {', '.join(sorted(ALLOWED_EXTENSIONS))}"
        }, 415

    ext = _ext(file.filename)
    file_type = "pdf" if ext == "pdf" else "image"
    safe_name = secure_filename(file.filename)
    unique_name = f"{uuid.uuid4().hex}_{safe_name}"

    dest_dir = _user_cert_dir(upload_folder, user_id)
    dest_path = os.path.join(dest_dir, unique_name)

    # Save to disk
    file.save(dest_path)
    file_size = os.path.getsize(dest_path)

    if file_size > MAX_FILE_BYTES:
        os.remove(dest_path)
        return {"error": "File too large. Maximum allowed size is 16 MB."}, 413

    # AI analysis
    analysis = _analyse(dest_path, file_type)

    # Persist certificate
    cert = Certificate(
        user_id=user_id,
        certificate_name=form.get("certificate_name", safe_name).strip() or safe_name,
        file_name=unique_name,
        file_path=dest_path,
        file_type=file_type,
        file_size=file_size,
        issuing_organization=form.get("issuing_organization", "").strip() or None,
        recipient_name=form.get("recipient_name", "").strip() or None,
        issue_date=form.get("issue_date", "").strip() or None,
        certificate_id_field=form.get("certificate_id", "").strip() or None,
        verification_status=analysis["status"],
        confidence_score=analysis["confidence_score"],
        ai_summary=analysis["ai_summary"],
        suspicious_reason=json.dumps(analysis["suspicious_reasons"]),
        qr_status=analysis["qr_status"],
        verified_at=datetime.now(timezone.utc),
    )
    db.session.add(cert)
    db.session.flush()  # get cert.id before history insert

    # Persist history entry
    history = VerificationHistory(
        user_id=user_id,
        certificate_id=cert.id,
        certificate_name=cert.certificate_name,
        verification_result=analysis["status"],
        confidence_score=analysis["confidence_score"],
        ai_summary=analysis["ai_summary"],
        suspicious_reason=json.dumps(analysis["suspicious_reasons"]),
    )
    db.session.add(history)
    db.session.commit()

    return {
        "message": "Certificate uploaded successfully.",
        "certificate": cert.to_dict(),
    }, 201


def get_certificates(user_id: int) -> tuple[dict, int]:
    """Return all certificates for a user, newest first."""
    certs = (
        Certificate.query
        .filter_by(user_id=user_id)
        .order_by(Certificate.upload_date.desc())
        .all()
    )
    return {"certificates": [c.to_dict() for c in certs], "total": len(certs)}, 200


def get_certificate(cert_id: int, user_id: int) -> tuple[dict, int]:
    cert = Certificate.query.filter_by(id=cert_id, user_id=user_id).first()
    if not cert:
        return {"error": "Certificate not found."}, 404
    return {"certificate": cert.to_dict()}, 200


def rename_certificate(cert_id: int, user_id: int, new_name: str) -> tuple[dict, int]:
    cert = Certificate.query.filter_by(id=cert_id, user_id=user_id).first()
    if not cert:
        return {"error": "Certificate not found."}, 404
    name = new_name.strip()
    if not name:
        return {"error": "Certificate name cannot be empty."}, 400
    cert.certificate_name = name
    db.session.commit()
    return {"message": "Certificate renamed successfully.", "certificate": cert.to_dict()}, 200


def delete_certificate(cert_id: int, user_id: int) -> tuple[dict, int]:
    cert = Certificate.query.filter_by(id=cert_id, user_id=user_id).first()
    if not cert:
        return {"error": "Certificate not found."}, 404

    # Remove file from disk
    if cert.file_path and os.path.isfile(cert.file_path):
        try:
            os.remove(cert.file_path)
        except OSError:
            pass  # log in production

    db.session.delete(cert)
    db.session.commit()
    return {"message": "Certificate deleted successfully."}, 200
