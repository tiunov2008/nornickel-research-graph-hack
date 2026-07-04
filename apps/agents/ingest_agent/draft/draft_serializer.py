"""Encode a local file for the shared `uploadFile` mutation.

The backend accepts `base64Content` plus file metadata. This module is a
thin wrapper that:
- reads the file bytes,
- computes SHA-256 (the backend also does this server-side as a fallback,
  but supplying the value avoids an unnecessary hash round-trip),
- returns a dict matching the `UploadFileInput` GraphQL input shape.
"""

from __future__ import annotations

import base64
import mimetypes
from dataclasses import dataclass
from hashlib import sha256
from pathlib import Path


@dataclass(frozen=True)
class UploadFileAttachment:
    """Plain mapping matching the GraphQL `UploadFileInput`."""

    file_name: str
    mime_type: str
    base64_content: str
    size_bytes: int
    checksum: str
    uploaded_file_id: str


def _guess_mime_type(file_name: str) -> str:
    mime, _ = mimetypes.guess_type(file_name)
    return mime or "application/octet-stream"


def encode_file_for_upload(
    local_path: Path,
    *,
    uploaded_file_id: str,
) -> UploadFileAttachment:
    """Read the file and produce an `UploadFileAttachment` ready for mutation.

    Args:
        local_path: absolute path to the file on disk.
        uploaded_file_id: opaque id for the `UploadedFile` node — must be
            passed back to `save_document_extraction_draft(input.uploadedFileId)`.
    """
    if not local_path.is_file():
        raise FileNotFoundError(f"Cannot encode missing file: {local_path}")

    content = local_path.read_bytes()
    digest = sha256(content).hexdigest()

    return UploadFileAttachment(
        file_name=local_path.name,
        mime_type=_guess_mime_type(local_path.name),
        base64_content=base64.b64encode(content).decode("ascii"),
        size_bytes=len(content),
        checksum=digest,
        uploaded_file_id=uploaded_file_id,
    )


def attachment_to_graphql(attachment: UploadFileAttachment) -> dict:
    """Map dataclass to the GraphQL input dict shape."""
    return {
        "fileName": attachment.file_name,
        "mimeType": attachment.mime_type,
        "base64Content": attachment.base64_content,
        "sizeBytes": attachment.size_bytes,
        "checksum": attachment.checksum,
        "uploadedFileId": attachment.uploaded_file_id,
    }


__all__ = ["UploadFileAttachment", "encode_file_for_upload", "attachment_to_graphql"]
