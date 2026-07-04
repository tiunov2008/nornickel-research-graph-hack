from __future__ import annotations

import json
import logging
import time
from uuid import uuid4

from flask import Flask, jsonify, request
from flask_cors import CORS

from assistant_agent.app.agent import run_agent
from assistant_agent.logging_config import configure_logging, get_logger, log_event, preview


configure_logging()
logger = get_logger("nornickel.agent.http")

app = Flask(__name__)
CORS(app, origins=["http://localhost:3067"])

ASSISTANT_RESPONSE_KEYS = {
    "status",
    "answer",
    "highlightedNodeIds",
    "highlightedEdgeIds",
}


def error_result(answer):
    return {
        "status": "error",
        "answer": answer,
        "highlightedNodeIds": [],
        "highlightedEdgeIds": [],
        "sources": [],
    }


def find_json_object(text):
    decoder = json.JSONDecoder()
    first_object = None

    for start, char in enumerate(text):
        if char != "{":
            continue

        try:
            payload, _ = decoder.raw_decode(text[start:])
        except json.JSONDecodeError:
            continue

        if not isinstance(payload, dict):
            continue

        if first_object is None:
            first_object = payload

        if ASSISTANT_RESPONSE_KEYS.issubset(payload.keys()):
            return payload

    return first_object


def normalize_agent_result(result, request_id=None):
    if not isinstance(result, str):
        return result

    text = result.strip()

    try:
        payload = json.loads(text)
    except json.JSONDecodeError:
        payload = find_json_object(text)

        if payload is not None:
            log_event(
                logger,
                "agent.normalize.fallback_json_found",
                level=logging.WARNING,
                request_id=request_id,
                raw_response=preview(text),
            )

    if payload is None:
        log_event(
            logger,
            "agent.normalize.invalid",
            level=logging.ERROR,
            request_id=request_id,
            reason="json_object_not_found",
            raw_response=preview(text),
        )
        return error_result("Agent returned a response without a JSON object.")

    if not isinstance(payload, dict):
        log_event(
            logger,
            "agent.normalize.invalid",
            level=logging.ERROR,
            request_id=request_id,
            reason="json_payload_is_not_object",
            raw_response=preview(text),
        )
        return error_result("Agent returned JSON, but not a response object.")

    return payload


@app.get("/health")
def health():
    return jsonify({"status": "ok"})


@app.post("/query")
def query():
    request_id = request.headers.get("X-Request-Id") or str(uuid4())
    started_at = time.perf_counter()
    data = request.get_json(silent=True) or {}
    question = data.get("question")

    log_event(
        logger,
        "agent.request.start",
        request_id=request_id,
        endpoint="/query",
        question=preview(question or ""),
    )

    if not question:
        duration_ms = round((time.perf_counter() - started_at) * 1000, 2)
        log_event(
            logger,
            "agent.request.finish",
            level=logging.WARNING,
            request_id=request_id,
            status="error",
            http_status=400,
            duration_ms=duration_ms,
            reason="missing_question",
        )
        return jsonify(
            {
                "status": "error",
                "answer": "question is required",
                "highlightedNodeIds": [],
                "highlightedEdgeIds": [],
                "sources": [],
            },
        ), 400

    try:
        result = run_agent(question, request_id=request_id)
        payload = normalize_agent_result(result, request_id=request_id)
    except Exception as error:
        duration_ms = round((time.perf_counter() - started_at) * 1000, 2)
        log_event(
            logger,
            "agent.request.error",
            level=logging.ERROR,
            request_id=request_id,
            duration_ms=duration_ms,
            error_type=type(error).__name__,
            error_message=str(error),
            exc_info=True,
        )
        return jsonify(error_result("Agent request execution failed.")), 500

    duration_ms = round((time.perf_counter() - started_at) * 1000, 2)
    log_event(
        logger,
        "agent.request.finish",
        request_id=request_id,
        status=payload.get("status"),
        http_status=200,
        duration_ms=duration_ms,
        highlighted_node_count=len(payload.get("highlightedNodeIds") or []),
        highlighted_edge_count=len(payload.get("highlightedEdgeIds") or []),
        answer=preview(payload.get("answer", "")),
    )

    return jsonify(payload)


def run_dev_server():
    app.run(host="0.0.0.0", port=8067, debug=True)


if __name__ == "__main__":
    run_dev_server()
