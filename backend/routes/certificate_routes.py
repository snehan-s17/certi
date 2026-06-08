"""
certificate_routes.py — Certificate upload, list, rename, and delete endpoints.

POST   /api/certificates/upload     → Upload & analyse a certificate
GET    /api/certificates            → List all user certificates
GET    /api/certificates/<id>       → Get single certificate
PUT    /api/certificates/<id>/rename → Rename a certificate
DELETE /api/certificates/<id>       → Delete certificate + file
"""
from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required

from models.user_model import User
from utils.jwt_handler import get_current_user_id
from services.upload_service import (
    upload_certificate,
    get_certificates,
    get_certificate,
    rename_certificate,
    delete_certificate,
)

cert_bp = Blueprint("certificates", __name__, url_prefix="/api/certificates")


# ── Upload ─────────────────────────────────────────────────────────────────────
@cert_bp.route("/upload", methods=["POST"])
@jwt_required()
def upload():
    """
    Upload a certificate file (PDF / JPG / PNG) and run AI verification.

    Form-data fields:
        file                  (required)
        certificate_name      (optional — defaults to filename)
        issuing_organization  (optional)
        recipient_name        (optional)
        issue_date            (optional)
        certificate_id        (optional)
    """
    user_id = get_current_user_id()
    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found."}), 404

    file = request.files.get("file")
    form = request.form.to_dict()
    upload_folder = current_app.config["UPLOAD_FOLDER"]

    response, status = upload_certificate(user_id, file, form, upload_folder)
    return jsonify(response), status


# ── List certificates ─────────────────────────────────────────────────────────
@cert_bp.route("", methods=["GET"])
@jwt_required()
def list_certificates():
    """Return all certificates for the authenticated user, newest first."""
    user_id = get_current_user_id()
    response, status = get_certificates(user_id)
    return jsonify(response), status


# ── Single certificate ────────────────────────────────────────────────────────
@cert_bp.route("/<int:cert_id>", methods=["GET"])
@jwt_required()
def single_certificate(cert_id: int):
    """Return full details of a single certificate."""
    user_id = get_current_user_id()
    response, status = get_certificate(cert_id, user_id)
    return jsonify(response), status


# ── Rename ────────────────────────────────────────────────────────────────────
@cert_bp.route("/<int:cert_id>/rename", methods=["PUT"])
@jwt_required()
def rename(cert_id: int):
    """
    Rename a certificate.

    Body (JSON):
        { "certificate_name": "New Name" }
    """
    user_id = get_current_user_id()
    data = request.get_json(silent=True) or {}
    new_name = data.get("certificate_name", "")
    response, status = rename_certificate(cert_id, user_id, new_name)
    return jsonify(response), status


# ── Delete ────────────────────────────────────────────────────────────────────
@cert_bp.route("/<int:cert_id>", methods=["DELETE"])
@jwt_required()
def delete(cert_id: int):
    """Delete a certificate record and remove its file from disk."""
    user_id = get_current_user_id()
    response, status = delete_certificate(cert_id, user_id)
    return jsonify(response), status
