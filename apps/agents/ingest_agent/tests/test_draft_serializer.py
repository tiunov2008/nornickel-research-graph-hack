"""Tests for the upload attachment serializer (spec 003 integration)."""

from __future__ import annotations

import hashlib

from apps.agents.ingest_agent.draft.draft_serializer import (
    attachment_to_graphql,
    encode_file_for_upload,
)


def test_encode_file_for_upload_produces_consistent_attachment(tmp_path):
    file_path = tmp_path / "doc.pdf"
    file_path.write_bytes(b"hello world")

    attachment = encode_file_for_upload(
        file_path,
        uploaded_file_id="file_local:abc123",
    )

    assert attachment.file_name == "doc.pdf"
    assert attachment.mime_type == "application/pdf"
    assert attachment.size_bytes == len(b"hello world")
    assert attachment.uploaded_file_id == "file_local:abc123"
    assert attachment.checksum == hashlib.sha256(b"hello world").hexdigest()


def test_encode_file_for_upload_uses_octet_stream_when_unknown(tmp_path):
    file_path = tmp_path / "blob.qwerty"
    file_path.write_bytes(b"\x00\x01\x02")

    attachment = encode_file_for_upload(
        file_path,
        uploaded_file_id="file_local:xyz",
    )

    assert attachment.mime_type == "application/octet-stream"
    assert attachment.size_bytes == 3


def test_encode_file_for_upload_rejects_missing_file(tmp_path):
    import pytest

    missing = tmp_path / "ghost.pdf"
    with pytest.raises(FileNotFoundError):
        encode_file_for_upload(missing, uploaded_file_id="file")


def test_attachment_to_graphql_maps_dataclass_to_mutation_input():
    from apps.agents.ingest_agent.draft.draft_serializer import (
        UploadFileAttachment,
    )

    attachment = UploadFileAttachment(
        file_name="paper.pdf",
        mime_type="application/pdf",
        base64_content="aGVsbG8=",
        size_bytes=5,
        checksum="deadbeef",
        uploaded_file_id="file_local:abc",
    )

    payload = attachment_to_graphql(attachment)

    assert payload == {
        "fileName": "paper.pdf",
        "mimeType": "application/pdf",
        "base64Content": "aGVsbG8=",
        "sizeBytes": 5,
        "checksum": "deadbeef",
        "uploadedFileId": "file_local:abc",
    }
