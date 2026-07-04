"""Stable internal error codes for the ingest agent service.

Codes are returned to API callers in stable form per spec 003 §11.
Stack traces and credentials MUST NOT be returned in `message`.
"""

from __future__ import annotations

from typing import ClassVar


class IngestAgentError(Exception):
    """Base class for all ingest-agent errors.

    `code` is the stable internal error code; `message` is the safe message
    that may be returned to the caller. Stack traces are never included.
    """

    code: ClassVar[str] = "INTERNAL_ERROR"
    user_message: ClassVar[str] = "Internal ingest service error"

    def __init__(self, message: str | None = None) -> None:
        safe = self.user_message
        super().__init__(message if message is not None else safe)
        self.safe_message = safe

    def to_dict(self) -> dict[str, str]:
        return {"code": self.code, "message": self.safe_message}


class FileNotFoundError_(IngestAgentError):  # noqa: N801 — stable API code name
    code = "FILE_NOT_FOUND"
    user_message = "Document file not found"


class FileNotAvailableError(IngestAgentError):
    code = "FILE_NOT_AVAILABLE"
    user_message = "Document temporarily unavailable"


class UnsupportedDocumentTypeError(IngestAgentError):
    code = "UNSUPPORTED_DOCUMENT_TYPE"
    user_message = "Document type is not supported"


class ExtractionFailedError(IngestAgentError):
    code = "EXTRACTION_FAILED"
    user_message = "Failed to obtain valid JSON from the LLM"


class LLMUnavailableError(IngestAgentError):
    code = "LLM_UNAVAILABLE"
    user_message = "LLM provider is not available"


class ValidationFailedError(IngestAgentError):
    code = "VALIDATION_FAILED"
    user_message = "Extracted data did not pass validation"


class DraftSaveFailedError(IngestAgentError):
    code = "DRAFT_SAVE_FAILED"
    user_message = "Failed to save extraction draft"


class DraftSaveNotImplementedError(IngestAgentError):
    """Raised when the backend has not implemented saveDocumentExtractionDraft yet."""

    code = "DRAFT_SAVE_NOT_IMPLEMENTED"
    user_message = "Draft save is not available - backend mutation not implemented"


class TextExtractionFailedError(IngestAgentError):
    """Raised when a parser cannot read text out of a document."""

    code = "TEXT_EXTRACTION_FAILED"
    user_message = "Could not extract text from document"


class LLMInvalidOutputError(IngestAgentError):
    """Raised when the LLM produces JSON that fails pydantic validation
    more than once (the one allowed retry has been spent)."""

    code = "LLM_INVALID_OUTPUT"
    user_message = "LLM produced invalid output after retry"


class UnsupportedFileTypeError(IngestAgentError):
    """Raised when `save_upload_file` receives something that is neither
    `.pdf` nor `.docx`."""

    code = "UNSUPPORTED_FILE_TYPE"
    user_message = "File type is not supported"


__all__ = [
    "IngestAgentError",
    "FileNotFoundError_",
    "FileNotAvailableError",
    "UnsupportedDocumentTypeError",
    "ExtractionFailedError",
    "LLMUnavailableError",
    "ValidationFailedError",
    "DraftSaveFailedError",
    "DraftSaveNotImplementedError",
    "TextExtractionFailedError",
    "LLMInvalidOutputError",
    "UnsupportedFileTypeError",
]
