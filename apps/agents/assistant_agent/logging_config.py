import json
import logging
import os
import sys
from datetime import datetime, timezone


DEFAULT_PREVIEW_CHARS = 500


class JsonFormatter(logging.Formatter):
    def format(self, record):
        payload = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "event": getattr(record, "event", record.getMessage()),
        }

        fields = getattr(record, "fields", None)
        if isinstance(fields, dict):
            payload.update(fields)

        if record.exc_info:
            payload["exception"] = self.formatException(record.exc_info)

        return json.dumps(payload, ensure_ascii=False, default=str)


def configure_logging():
    level_name = os.getenv("LOG_LEVEL", "DEBUG").upper()
    level = getattr(logging, level_name, logging.DEBUG)

    root_logger = logging.getLogger()
    root_logger.setLevel(level)

    for handler in root_logger.handlers[:]:
        root_logger.removeHandler(handler)

    handler = logging.StreamHandler(sys.stdout)
    handler.setFormatter(JsonFormatter())
    root_logger.addHandler(handler)

    for logger_name in ("openai", "httpcore", "httpx"):
        logging.getLogger(logger_name).setLevel(logging.WARNING)


def get_logger(name):
    return logging.getLogger(name)


def preview(value, limit=None):
    max_length = limit if limit is not None else int(
        os.getenv("LOG_PREVIEW_CHARS", str(DEFAULT_PREVIEW_CHARS)),
    )

    if isinstance(value, str):
        text = value
    else:
        try:
            text = json.dumps(value, ensure_ascii=False, default=str)
        except TypeError:
            text = str(value)

    truncated = len(text) > max_length

    return {
        "preview": text[:max_length],
        "length": len(text),
        "truncated": truncated,
    }


def log_event(logger, event, level=logging.INFO, exc_info=None, **fields):
    logger.log(
        level,
        event,
        extra={"event": event, "fields": fields},
        exc_info=exc_info,
    )
