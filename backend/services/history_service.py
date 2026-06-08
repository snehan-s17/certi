"""
history_service.py — Verification history query, search, and filter logic.
"""
from models.history_model import VerificationHistory
from models.certificate_model import Certificate


def get_history(
    user_id: int,
    status_filter: str | None = None,
    search: str | None = None,
) -> tuple[dict, int]:
    """
    Return verification history for a user with optional filter/search.

    Args:
        user_id       : Authenticated user's ID.
        status_filter : Filter by verification_result ('authentic'|'suspicious'|'forged').
        search        : Case-insensitive substring match on certificate_name.

    Returns:
        (response_dict, http_status_code)
    """
    query = (
        VerificationHistory.query
        .filter_by(user_id=user_id)
        .order_by(VerificationHistory.verification_date.desc())
    )

    # ── Status filter ──────────────────────────────────────────────────────────
    VALID_STATUSES = {
        Certificate.STATUS_AUTHENTIC,
        Certificate.STATUS_SUSPICIOUS,
        Certificate.STATUS_FORGED,
        Certificate.STATUS_PENDING,
    }
    if status_filter:
        sf = status_filter.strip().lower()
        if sf not in VALID_STATUSES:
            return {
                "error": f"Invalid status filter. Valid values: {', '.join(sorted(VALID_STATUSES))}"
            }, 400
        query = query.filter(VerificationHistory.verification_result == sf)

    # ── Search ─────────────────────────────────────────────────────────────────
    if search:
        pattern = f"%{search.strip()}%"
        query = query.filter(
            VerificationHistory.certificate_name.ilike(pattern)
        )

    entries = query.all()
    return {
        "history": [e.to_dict() for e in entries],
        "total": len(entries),
    }, 200


def get_history_entry(entry_id: int, user_id: int) -> tuple[dict, int]:
    """Fetch a single history entry belonging to the current user."""
    entry = VerificationHistory.query.filter_by(id=entry_id, user_id=user_id).first()
    if not entry:
        return {"error": "History entry not found."}, 404
    return {"entry": entry.to_dict()}, 200


def get_stats(user_id: int) -> tuple[dict, int]:
    """
    Return summary statistics for a user's verification history.
    Useful for dashboard widgets.
    """
    entries = VerificationHistory.query.filter_by(user_id=user_id).all()

    counts = {
        Certificate.STATUS_AUTHENTIC:  0,
        Certificate.STATUS_SUSPICIOUS: 0,
        Certificate.STATUS_FORGED:     0,
        Certificate.STATUS_PENDING:    0,
    }
    scores = []

    for e in entries:
        status = e.verification_result
        if status in counts:
            counts[status] += 1
        if e.confidence_score is not None:
            scores.append(e.confidence_score)

    avg_confidence = round(sum(scores) / len(scores), 4) if scores else None

    return {
        "total_verifications": len(entries),
        "authentic":           counts[Certificate.STATUS_AUTHENTIC],
        "suspicious":          counts[Certificate.STATUS_SUSPICIOUS],
        "forged":              counts[Certificate.STATUS_FORGED],
        "pending":             counts[Certificate.STATUS_PENDING],
        "average_confidence":  avg_confidence,
    }, 200
