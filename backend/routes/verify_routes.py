"""
verify_routes.py — Certificate verification endpoint.
"""
import os
import uuid
from flask import Blueprint, request, jsonify, current_app, send_from_directory
from flask_jwt_extended import jwt_required
from werkzeug.utils import secure_filename

from extensions import db
from models.user_model import User
from models.certificate_model import Certificate
from models.history_model import VerificationHistory
from utils.jwt_handler import get_current_user_id

from services.ocr_service import extract_text
from services.qr_service import detect_qr
from services.metadata_service import analyze_metadata
from services.ai_verification_service import verify_certificate
from services.report_service import generate_report

verify_bp = Blueprint("verify", __name__, url_prefix="/api/verify")

ALLOWED_EXTENSIONS = {"pdf", "jpg", "jpeg", "png"}
MAX_FILE_BYTES = 10 * 1024 * 1024  # 10 MB

def _allowed(filename: str) -> bool:
    if '.' not in filename:
        return False
    ext = filename.rsplit(".", 1)[-1].lower()
    return ext in ALLOWED_EXTENSIONS

@verify_bp.route("", methods=["POST"])
@jwt_required(optional=True)
def verify_endpoint():
    """
    POST /api/verify
    Process:
    1. Receive certificate
    2. Run OCR
    3. Run QR detection
    4. Run metadata analysis
    5. Generate confidence score
    6. Save history
    7. Generate report
    """
    user_id = get_current_user_id()
    if not user_id:
        user_id = 1  # Fallback for mocked frontend
    user = User.query.get(user_id)
    if not user:
        # Create a dummy user for testing if DB is empty
        user = User(email="guest@certiguard.com", full_name="Guest User", password_hash="dummy")
        db.session.add(user)
        db.session.commit()
        user_id = user.id

    file = request.files.get("file")
    if not file or not file.filename:
        return jsonify({"error": "No file provided."}), 400

    if not _allowed(file.filename):
        return jsonify({"error": "Unsupported file type"}), 415

    # ── Save File ─────────────────────────────────────────────────────────────
    upload_folder = current_app.config["UPLOAD_FOLDER"]
    user_dir = os.path.join(upload_folder, "certificates", str(user_id))
    os.makedirs(user_dir, exist_ok=True)

    safe_name = secure_filename(file.filename)
    unique_name = f"{uuid.uuid4().hex}_{safe_name}"
    dest_path = os.path.join(user_dir, unique_name)
    
    file.save(dest_path)
    file_size = os.path.getsize(dest_path)
    
    if file_size > MAX_FILE_BYTES:
        os.remove(dest_path)
        return jsonify({"error": "File too large. Maximum size is 10 MB."}), 413
        
    ext = safe_name.rsplit(".", 1)[-1].lower()
    file_type = "pdf" if ext == "pdf" else "image"

    try:
        # ── 2. Run OCR ────────────────────────────────────────────────────────────
        ocr_result = extract_text(dest_path)
        # If OCR fails or returns empty, continue with empty text (don't block)
        if "error" in ocr_result:
            ocr_result = {"ocr_text": ""}
            
        # ── 3. Run QR detection ───────────────────────────────────────────────────
        qr_result = detect_qr(dest_path)
        
        # ── 4. Run metadata analysis ──────────────────────────────────────────────
        metadata_result = analyze_metadata(dest_path)
        
        # ── 5. Generate confidence score ──────────────────────────────────────────
        verification_result = verify_certificate(ocr_result, qr_result, metadata_result)
        
        # Normalize result to lowercase DB status constants
        raw_result = verification_result["result"].upper()
        if raw_result == "AUTHENTIC":
            db_status = "authentic"
        elif raw_result == "NEEDS REVIEW":
            db_status = "suspicious"
        else:
            db_status = "forged"

        # Confidence: AI returns 0-100; DB stores 0.0-1.0
        confidence_int = verification_result["confidence"]      # 0-100 for frontend
        confidence_float = round(confidence_int / 100.0, 4)     # 0.0-1.0 for DB

        import json
        explanations_json = json.dumps(verification_result.get("explanations", []))

        # Create Certificate Record
        cert = Certificate(
            user_id=user_id,
            certificate_name=request.form.get("certificate_name", safe_name).strip() or safe_name,
            file_name=unique_name,
            file_path=dest_path,
            file_type=file_type,
            file_size=file_size,
            verification_status=db_status,
            confidence_score=confidence_float,
            ai_summary=verification_result["summary"],
            suspicious_reason=explanations_json,
            qr_status="found" if qr_result.get("qr_found") else "not_found",
        )
        db.session.add(cert)
        db.session.flush()
        
        # ── 6. Save history ───────────────────────────────────────────────────────
        history = VerificationHistory(
            user_id=user_id,
            certificate_id=cert.id,
            certificate_name=cert.certificate_name,
            verification_result=db_status,
            confidence_score=confidence_float,
            ai_summary=verification_result["summary"],
            suspicious_reason=explanations_json,
        )
        db.session.add(history)
        db.session.commit()
        
        # ── 7. Generate report ────────────────────────────────────────────────────
        report_data = {
            "user_name": user.full_name,
            "certificate_name": cert.certificate_name,
            "ocr_summary": "Text extracted successfully." if ocr_result.get("ocr_text") else "No text extracted.",
            "qr_result": "QR Found" if qr_result.get("qr_found") else "No QR Found",
            "confidence_score": verification_result["confidence"],
            "final_verdict": verification_result["result"]
        }
        report_result = generate_report(report_data, current_app.root_path)

        return jsonify({
            "result": verification_result["result"],
            "confidence": confidence_int,
            "ocr_text": ocr_result.get("ocr_text", ""),
            "qr_found": qr_result.get("qr_found", False),
            "summary": verification_result["summary"],
            "explanations": verification_result.get("explanations", []),
            "report_url": report_result["report_url"]
        }), 200

    except Exception as e:
        # Cleanup on failure
        if os.path.exists(dest_path):
            os.remove(dest_path)
        print(f"Verification Error: {e}")
        return jsonify({"error": "Verification failed due to an internal error."}), 500

@verify_bp.route("/reports/<path:filename>")
def serve_report(filename):
    """Serve generated PDF reports."""
    reports_dir = os.path.join(current_app.root_path, "reports")
    return send_from_directory(reports_dir, filename)
