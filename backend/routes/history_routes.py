"""
history_routes.py — Verification history endpoints.

GET /api/history                → Full history (supports ?status=&search=)
GET /api/history/stats          → Aggregated dashboard statistics
GET /api/history/<id>           → Single history entry
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required

from utils.jwt_handler import get_current_user_id
from services.history_service import get_history, get_history_entry, get_stats

history_bp = Blueprint("history", __name__, url_prefix="/api/history")


# ── Full history ───────────────────────────────────────────────────────────────
@history_bp.route("", methods=["GET"])
@jwt_required()
def list_history():
    """
    Return verification history for the authenticated user.

    Query params (all optional):
        status : 'authentic' | 'suspicious' | 'forged' | 'pending'
        search : substring search on certificate name (case-insensitive)

    Examples:
        GET /api/history
        GET /api/history?status=authentic
        GET /api/history?search=stanford
        GET /api/history?status=suspicious&search=mit
    """
    user_id       = get_current_user_id()
    status_filter = request.args.get("status")
    search        = request.args.get("search")
    response, status = get_history(user_id, status_filter=status_filter, search=search)
    return jsonify(response), status


# ── Stats ─────────────────────────────────────────────────────────────────────
@history_bp.route("/stats", methods=["GET"])
@jwt_required()
def stats():
    """Return aggregated verification statistics for the current user."""
    user_id = get_current_user_id()
    response, status = get_stats(user_id)
    return jsonify(response), status


# ── Single entry ──────────────────────────────────────────────────────────────
@history_bp.route("/<int:entry_id>", methods=["GET"])
@jwt_required()
def single_entry(entry_id: int):
    """Return details of a single history entry."""
    user_id = get_current_user_id()
    response, status = get_history_entry(entry_id, user_id)
    return jsonify(response), status
