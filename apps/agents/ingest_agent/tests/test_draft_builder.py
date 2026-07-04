"""Tests for the draft builder (spec 003 FR-009 / SC-008)."""

from unittest.mock import MagicMock

import pytest

from apps.agents.shared.graphql.errors import GraphQLClientError

from apps.agents.ingest_agent.common_types import (
    DocumentType,
    EntityType,
    RelationType,
)
from apps.agents.ingest_agent.draft.contract_schemas import (
    SaveDocumentExtractionDraftInput,
)
from apps.agents.ingest_agent.draft.draft_builder import (
    DRY_RUN_STATUS,
    SAVED_STATUS,
    build_draft_payload,
    generate_local_ids,
    save_draft,
    save_draft_two_step,
    serialise_to_json,
)
from apps.agents.ingest_agent.matching.deduplicator import DedupResult
from apps.agents.ingest_agent.pipeline.types import (
    ExtractedEntity,
    ExtractedRelation,
)


def _entity(temp_id: str = "e1", label: str = "Nickel"):
    return ExtractedEntity(
        temp_id=temp_id,
        type=EntityType.MATERIAL,
        label=label,
        confidence=0.9,
        chunk_index=1,
        page=1,
        quote="nickel mentioned",
    )


def _relation(temp_id: str = "r1", source: str = "e1", target: str = "e2"):
    return ExtractedRelation(
        temp_id=temp_id,
        type=RelationType.USES_MATERIAL,
        from_temp_id=source,
        to_temp_id=target,
        confidence=0.8,
        chunk_index=1,
        page=1,
        quote="process uses nickel",
    )


def test_generate_local_ids_use_local_sha256_prefix(tmp_path):
    file_path = tmp_path / "doc.pdf"
    file_path.write_bytes(b"hello world")
    ingestion_id, uploaded_file_id = generate_local_ids(file_path)
    assert ingestion_id.startswith("ing_local:")
    assert uploaded_file_id.startswith("file_local:")
    assert ingestion_id != uploaded_file_id


def test_build_draft_payload_includes_entities_and_relations():
    payload, warnings = build_draft_payload(
        ingestion_id="ing_test",
        uploaded_file_id="file_test",
        document_type=DocumentType.PDF,
        entities_with_dedup=[(_entity(), DedupResult(existing_entity_id=None, warnings=[]))],
        relations=[_relation(source="e1", target="e1")],
        warnings=[],
        document_meta={"title": "t"},
    )
    assert isinstance(payload, SaveDocumentExtractionDraftInput)
    assert payload.ingestion_id == "ing_test"
    assert len(payload.entities) == 1
    assert isinstance(warnings, list)


def test_build_draft_payload_drops_unknown_relation_target_as_critical():
    payload, warnings = build_draft_payload(
        ingestion_id="ing_test",
        uploaded_file_id="file_test",
        document_type=DocumentType.PDF,
        entities_with_dedup=[(_entity(), DedupResult(existing_entity_id=None, warnings=[]))],
        relations=[_relation(source="e1", target="missing_id")],
        warnings=[],
    )
    assert payload.relations == []
    assert any(
        w.code == "RELATION_REFERENCES_UNKNOWN_ID" and w.severity == "CRITICAL"
        for w in warnings
    )


def test_save_draft_dry_run_skips_graphql():
    payload, _ = build_draft_payload(
        ingestion_id="ing_dry",
        uploaded_file_id="file_dry",
        document_type=DocumentType.PDF,
        entities_with_dedup=[],
        relations=[],
        warnings=[],
    )
    written: list = []
    status, summary, preview = save_draft(
        payload,
        graphql_client=MagicMock(),
        dry_run=True,
        on_dry_run_serialise=lambda p: written.append(p),
    )
    assert status == DRY_RUN_STATUS
    assert preview is None
    assert written == [payload]
    assert "Dry run" in summary


def test_save_draft_full_mode_calls_graphql():
    payload, _ = build_draft_payload(
        ingestion_id="ing_full",
        uploaded_file_id="file_full",
        document_type=DocumentType.PDF,
        entities_with_dedup=[(_entity(), DedupResult(existing_entity_id=None, warnings=[]))],
        relations=[],
        warnings=[],
    )
    graphql = MagicMock()
    graphql.save_document_extraction_draft.return_value = {
        "ingestionId": "ing_full",
        "summary": "ok",
        "preview": {"entities": []},
    }
    graphql.save_document_extraction_draft.return_value_summary = "ok"
    status, _summary, preview = save_draft(
        payload,
        graphql_client=graphql,
        dry_run=False,
        on_dry_run_serialise=lambda p: None,
    )
    assert status == SAVED_STATUS
    graphql.save_document_extraction_draft.assert_called_once()


def test_save_draft_degrades_to_dry_run_on_not_implemented():
    payload, _ = build_draft_payload(
        ingestion_id="ing_impl",
        uploaded_file_id="file_impl",
        document_type=DocumentType.PDF,
        entities_with_dedup=[(_entity(), DedupResult(existing_entity_id=None, warnings=[]))],
        relations=[],
        warnings=[],
    )
    graphql = MagicMock()
    graphql.save_document_extraction_draft.side_effect = GraphQLClientError(
        "GraphQLClient.save_document_extraction_draft is not implemented in Bucket 1",
    )
    written: list = []
    status, summary, _preview = save_draft(
        payload,
        graphql_client=graphql,
        dry_run=False,
        on_dry_run_serialise=lambda p: written.append(p),
    )
    assert status == DRY_RUN_STATUS
    assert written == [payload]
    assert "not implemented" in summary.lower()


def test_save_draft_other_graphql_error_raises_draft_save_failed():
    from apps.agents.ingest_agent.errors import DraftSaveFailedError

    payload, _ = build_draft_payload(
        ingestion_id="ing_err",
        uploaded_file_id="file_err",
        document_type=DocumentType.PDF,
        entities_with_dedup=[(_entity(), DedupResult(existing_entity_id=None, warnings=[]))],
        relations=[],
        warnings=[],
    )
    graphql = MagicMock()
    graphql.save_document_extraction_draft.side_effect = GraphQLClientError(
        "type validation failed: scalar mismatch",
    )
    with pytest.raises(DraftSaveFailedError):
        save_draft(
            payload,
            graphql_client=graphql,
            dry_run=False,
            on_dry_run_serialise=lambda p: None,
        )


def test_serialise_to_json_writes_readable_payload(tmp_path):
    payload, _ = build_draft_payload(
        ingestion_id="ing_serial",
        uploaded_file_id="file_serial",
        document_type=DocumentType.PDF,
        entities_with_dedup=[(_entity(), DedupResult(existing_entity_id=None, warnings=[]))],
        relations=[],
        warnings=[],
    )
    out = serialise_to_json(payload, tmp_path)
    assert out.is_file()
    assert "ing_serial" in out.name
    assert "entities" in out.read_text(encoding="utf-8")


# ---------------------------------------------------------------------------
# 2-step pipeline: uploadFile + saveDocumentExtractionDraft
# ---------------------------------------------------------------------------


def _two_step_input_payload():
    payload, _ = build_draft_payload(
        ingestion_id="ing_2step",
        uploaded_file_id="placeholder",
        document_type=DocumentType.PDF,
        entities_with_dedup=[
            (_entity(), DedupResult(existing_entity_id=None, warnings=[])),
        ],
        relations=[],
        warnings=[],
    )
    return payload


def _two_step_attachment_payload():
    return {
        "fileName": "doc.pdf",
        "mimeType": "application/pdf",
        "base64Content": "aGVsbG8=",
        "sizeBytes": 5,
        "checksum": "deadbeef",
        "uploadedFileId": "file_local:placeholder",
    }


def test_save_draft_two_step_full_mode_calls_upload_then_draft():
    payload = _two_step_input_payload()
    graphql = MagicMock()
    uplink = MagicMock()
    uplink.id = "file_local:resolved"
    graphql.upload_file.return_value = uplink
    draft_result = MagicMock()
    draft_result.raw = {
        "ingestionId": "ing_2step",
        "summary": "ok",
    }
    draft_result.summary = "ok"
    graphql.save_document_extraction_draft.return_value = draft_result

    written: list = []
    status, summary, preview = save_draft_two_step(
        payload=payload,
        graphql_client=graphql,
        attachment_payload=_two_step_attachment_payload(),
        dry_run=False,
        on_dry_run_serialise=lambda p: written.append(p),
    )

    assert status == SAVED_STATUS
    assert summary == "ok"
    graphql.upload_file.assert_called_once()
    graphql.save_document_extraction_draft.assert_called_once()
    call = graphql.save_document_extraction_draft.call_args
    sent_payload = call.args[0]
    assert sent_payload["uploadedFileId"] == "file_local:resolved"
    assert written == []


def test_save_draft_two_step_degrades_on_draft_not_implemented():
    payload = _two_step_input_payload()
    graphql = MagicMock()
    graphql.upload_file.return_value.id = "file_local:resolved"
    graphql.save_document_extraction_draft.side_effect = GraphQLClientError(
        "saveDocumentExtractionDraft is not implemented yet",
    )
    written: list = []
    status, _summary, preview = save_draft_two_step(
        payload=payload,
        graphql_client=graphql,
        attachment_payload=_two_step_attachment_payload(),
        dry_run=False,
        on_dry_run_serialise=lambda p: written.append(p),
    )
    assert status == DRY_RUN_STATUS
    assert preview is None
    assert len(written) == 1
    assert written[0].uploaded_file_id == "file_local:resolved"


def test_save_draft_two_step_raises_draft_save_failed_on_upload_4xx():
    from apps.agents.ingest_agent.errors import DraftSaveFailedError

    payload = _two_step_input_payload()
    graphql = MagicMock()
    graphql.upload_file.side_effect = GraphQLClientError(
        "validation error: scalar mismatch",
    )
    with pytest.raises(DraftSaveFailedError):
        save_draft_two_step(
            payload=payload,
            graphql_client=graphql,
            attachment_payload=_two_step_attachment_payload(),
            dry_run=False,
            on_dry_run_serialise=lambda p: None,
        )


def test_save_draft_two_step_raises_on_other_draft_error():
    from apps.agents.ingest_agent.errors import DraftSaveFailedError

    payload = _two_step_input_payload()
    graphql = MagicMock()
    graphql.upload_file.return_value.id = "file_local:resolved"
    graphql.save_document_extraction_draft.side_effect = GraphQLClientError(
        "scalar mismatch",
    )
    with pytest.raises(DraftSaveFailedError):
        save_draft_two_step(
            payload=payload,
            graphql_client=graphql,
            attachment_payload=_two_step_attachment_payload(),
            dry_run=False,
            on_dry_run_serialise=lambda p: None,
        )


def test_save_draft_two_step_dry_run_skips_both_calls():
    payload = _two_step_input_payload()
    graphql = MagicMock()
    written: list = []
    status, _summary, preview = save_draft_two_step(
        payload=payload,
        graphql_client=graphql,
        attachment_payload=_two_step_attachment_payload(),
        dry_run=True,
        on_dry_run_serialise=lambda p: written.append(p),
    )
    assert status == DRY_RUN_STATUS
    graphql.upload_file.assert_not_called()
    graphql.save_document_extraction_draft.assert_not_called()
    assert written == [payload]
