"""HTTP routes for the ingest agent (spec 003)."""

from __future__ import annotations

import logging
from typing import Literal

from flask import Blueprint, jsonify, request

from apps.agents.ingest_agent.config import load_config
from apps.agents.ingest_agent.pipeline.orchestrator import IngestOrchestrator

ingest_bp = Blueprint("ingest", __name__)
LOG = logging.getLogger("ingest_agent.http")

Mode = Literal["dry_run", "full", "auto"]


# Per spec 003 FR-014 every failure mode must surface as a proper HTTP
# status. The pipeline returns a dict with `status`: a normal run yields
# `draft_saved` (HTTP 200), a degraded dry-run yields
# `draft_unavailable_backend_not_ready` (also HTTP 200 -- not an error,
# it's graceful degradation), and a real failure yields `status="error"`
# with `errorCode` set -- that one maps to HTTP 400.
_NORMAL_STATUSES = {"draft_saved", "draft_unavailable_backend_not_ready"}


@ingest_bp.post("/ingest/document")
def ingest_document():
    uploaded_file = request.files.get("file")
    mode_value = request.form.get("mode", "auto")
    if mode_value not in ("dry_run", "full", "auto"):
        return jsonify(
            {
                "status": "error",
                "errorCode": "BAD_REQUEST",
                "message": (
                    "mode must be one of: 'dry_run', 'full', 'auto' "
                    f"(got '{mode_value}')"
                ),
                "warnings": [],
            }
        ), 400

    mode: Mode = mode_value  # type: ignore[assignment]

    if uploaded_file is None:
        return jsonify(
            {
                "status": "error",
                "errorCode": "BAD_REQUEST",
                "message": "file field is required (multipart/form-data)",
                "warnings": [],
            }
        ), 400

    try:
        config = load_config()
        orchestrator = IngestOrchestrator(config=config)
        result = orchestrator.ingest_document(
            file=uploaded_file,
            mode=mode,
        )
    except ValueError as error:
        return jsonify(
            {
                "status": "error",
                "errorCode": "BAD_REQUEST",
                "message": str(error),
                "warnings": [],
            }
        ), 400
    except Exception:
        LOG.exception("ingest: unexpected error")
        return jsonify(
            {
                "status": "error",
                "errorCode": "INTERNAL_ERROR",
                "message": "Unexpected ingest agent error",
                "warnings": [],
            }
        ), 500

    # The orchestrator already swallows IngestAgentError into a result
    # dict with status="error" + errorCode. Mirror that into a proper
    # HTTP status so callers can tell real failures apart from a
    # pipeline that completed and saved (or fell back to dry-run).
    if isinstance(result, dict) and result.get("status") == "error":
        return jsonify({
            "error": {
                "code": result.get("errorCode") or "INGEST_ERROR",
                "message": result.get("message") or "Ingest pipeline failed",
            },
            "warnings": result.get("warnings") or [],
        }), 400

    if isinstance(result, dict) and result.get("status") in _NORMAL_STATUSES:
        return jsonify(result), 200

    # Unknown future status; keep behaviour backwards-compatible.
    return jsonify(result), 200
