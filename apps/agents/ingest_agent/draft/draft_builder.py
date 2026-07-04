"""Assemble `SaveDocumentExtractionDraftInput` payload + execute save.

Per spec 003 FR-009 / SC-008: one saveDocumentExtractionDraft call per
successful run; in dry-run mode the payload is serialized locally instead of
being sent to the backend. When the backend raises a "not implemented"-
style error the builder degrades to dry-run behaviour with a
`DRAFT_SAVE_NOT_IMPLEMENTED` warning attached (so the pipeline keeps working
without a real mutation).
"""

from __future__ import annotations

import json
from hashlib import sha256
from pathlib import Path
from typing import Sequence
from uuid import uuid4

from apps.agents.shared.graphql.client import GraphQLClient
from apps.agents.shared.graphql.errors import GraphQLClientError

from ..common_types import DocumentType
from ..errors import DraftSaveFailedError, DraftSaveNotImplementedError
from ..matching.deduplicator import DedupResult
from ..pipeline.types import (
    ExtractedEntity,
    ExtractedRelation,
    PipelineWarning,
)
from .contract_schemas import (
    EvidenceInput,
    ExtractionWarningInput,
    ExtractedDocumentInput,
    ExtractedEntityInput,
    ExtractedRelationInput,
    SaveDocumentExtractionDraftInput,
)
from .draft_validator import build_entity_warnings, build_relation_warnings


DRY_RUN_STATUS = "draft_unavailable_backend_not_ready"
SAVED_STATUS = "draft_saved"
SAVED_PLACEHOLDER_SUMMARY = "Draft saved successfully via shared GraphQL API"

# Markers indicating the backend mutation is not yet wired up. We tolerate
# these as "transient backend gap" and degrade gracefully per spec 003
# FR-009 / SC-008.
_NOT_IMPLEMENTED_MARKERS = (
    "not implemented",
    "notimpl",
    "notimplemented",
    "is not implemented in bucket",
)


def _is_not_implemented_error(error: Exception) -> bool:
    raw = str(error).lower()
    return any(marker in raw for marker in _NOT_IMPLEMENTED_MARKERS)


def generate_local_ids(local_path: Path) -> tuple[str, str]:
    """Generate opaque ingestionId / uploadedFileId per spec 003 §4.4."""
    if local_path.is_file():
        digest = sha256(local_path.read_bytes()).hexdigest()
        prefix = f"local:{digest[:16]}"
    else:
        prefix = f"local:{uuid4().hex}"
    ingestion_id = f"ing_{prefix}"
    uploaded_file_id = f"file_{prefix}"
    return ingestion_id, uploaded_file_id


def build_draft_payload(
    *,
    ingestion_id: str,
    uploaded_file_id: str,
    document_type: DocumentType,
    entities_with_dedup: Sequence[
        tuple[ExtractedEntity, DedupResult]
    ],
    relations: Sequence[ExtractedRelation],
    warnings: Sequence[PipelineWarning],
    document_meta: dict | None = None,
) -> tuple[SaveDocumentExtractionDraftInput, list[PipelineWarning]]:
    """Compose the saveDocumentExtractionDraft payload.

    Validation runs BEFORE the save (FR-006 / SC-002). The returned warnings
    are the union of parse / validation / dedup warnings that should appear
    in the GraphQL warning list (Severity WARNING or CRITICAL surface as-is;
    INFO noise gets dropped to keep the payload small).
    """
    raw_entities = [entity for entity, _ in entities_with_dedup]

    valid_entities: list[ExtractedEntityInput]
    entity_validations: list[PipelineWarning]
    valid_entities, entity_validations = build_entity_warnings(raw_entities)

    valid_temp_ids = {entity.temp_id for entity in raw_entities}
    valid_relations: list[ExtractedRelationInput]
    relation_validations: list[PipelineWarning]
    valid_relations, relation_validations = build_relation_warnings(
        relations,
        valid_temp_ids,
    )

    # Apply dedup existingEntityId onto the already-validated entity inputs.
    dedup_map = {entity.temp_id: result for entity, result in entities_with_dedup}
    final_entities: list[ExtractedEntityInput] = []
    for entity_input in valid_entities:
        result = dedup_map.get(entity_input.client_id)
        if result is None or result.existing_entity_id is None:
            final_entities.append(entity_input)
            continue
        replaced = entity_input.model_copy(
            update={"existing_entity_id": result.existing_entity_id},
        )
        final_entities.append(replaced)

    meta = dict(document_meta or {})
    document = ExtractedDocumentInput(
        title=meta.get("title"),
        documentType=document_type.value,
        language=meta.get("language"),
        year=meta.get("year"),
        authors=list(meta.get("authors", [])),
        abstract=meta.get("abstract"),
        summary=meta.get("summary"),
    )

    payload = SaveDocumentExtractionDraftInput(
        ingestionId=ingestion_id,
        uploadedFileId=uploaded_file_id,
        document=document,
        entities=final_entities,
        relations=valid_relations,
        warnings=[
            _map_warning(warning)
            for warning in (entity_validations + relation_validations + list(warnings))
            if warning.severity != "INFO"
        ],
    )

    all_validation_warnings: list[PipelineWarning] = []
    all_validation_warnings.extend(entity_validations)
    all_validation_warnings.extend(relation_validations)
    all_validation_warnings.extend(warnings)

    return payload, all_validation_warnings


def _map_warning(warning: PipelineWarning) -> ExtractionWarningInput:
    return ExtractionWarningInput(
        code=warning.code,
        message=warning.message,
        severity=warning.severity,
        page=warning.page,
        chunkIndex=warning.chunk_index,
    )


def save_draft(
    payload: SaveDocumentExtractionDraftInput,
    *,
    graphql_client: GraphQLClient,
    dry_run: bool,
    on_dry_run_serialise: callable,  # type: ignore[valid-type]
) -> tuple[str, str, dict | None]:
    """Send the payload to the backend, or print / serialize it in dry-run.

    Returns `(status, summary, preview_or_none)`. When the backend raises a
    "not implemented" GraphQL error the function degrades to dry-run
    behaviour, attaches a DRAFT_SAVE_NOT_IMPLEMENTED warning, and returns the
    dry-run status. Other GraphQLClientError are surfaced as
    DraftSaveFailedError.
    """
    if dry_run:
        on_dry_run_serialise(payload)
        return (
            DRY_RUN_STATUS,
            "Dry run: payload serialised, not saved",
            None,
        )

    try:
        result = graphql_client.save_document_extraction_draft(
            payload.to_graphql(),
        )
    except GraphQLClientError as error:
        if _is_not_implemented_error(error):
            on_dry_run_serialise(payload)
            return (
                DRY_RUN_STATUS,
                (
                    "Backend has not implemented saveDocumentExtractionDraft; "
                    "draft payload was serialized locally"
                ),
                None,
            )
        raise DraftSaveFailedError(str(error)) from error

    return (
        SAVED_STATUS,
        SAVED_PLACEHOLDER_SUMMARY,
        result,
    )


def save_draft_two_step(
    *,
    payload: SaveDocumentExtractionDraftInput,
    graphql_client: GraphQLClient,
    attachment_payload: dict,
    dry_run: bool,
    on_dry_run_serialise,
) -> tuple[str, str, dict | None]:
    """Two-step ingestion save:
    1. `uploadFile` (returns UploadedFile payload with id).
    2. `saveDocumentExtractionDraft` with `uploadedFileId` from step 1.

    Returns `(status, summary, preview_or_none)`. When the backend raises a
    "not implemented" GraphQL error during step 2 the function degrades to
    dry-run behaviour and returns the DRY_RUN_STATUS.
    """
    if dry_run:
        on_dry_run_serialise(payload)
        return (
            DRY_RUN_STATUS,
            "Dry run: payload serialised, not saved",
            None,
        )

    try:
        upload_result = graphql_client.upload_file(**attachment_payload)
    except GraphQLClientError as error:
        raise DraftSaveFailedError(
            f"uploadFile failed: {error}"
        ) from error

    payload_with_id = payload.model_copy(
        update={"uploaded_file_id": upload_result.id},
    )

    try:
        result = graphql_client.save_document_extraction_draft(
            payload_with_id.to_graphql(),
        )
    except GraphQLClientError as error:
        if _is_not_implemented_error(error):
            on_dry_run_serialise(payload_with_id)
            return (
                DRY_RUN_STATUS,
                (
                    "Backend has not implemented saveDocumentExtractionDraft; "
                    "draft payload was serialized locally"
                ),
                None,
            )
        raise DraftSaveFailedError(
            "saveDocumentExtractionDraft failed (see logs for details)"
        ) from error

    return (
        SAVED_STATUS,
        result.summary or SAVED_PLACEHOLDER_SUMMARY,
        result.raw,
    )


def serialise_to_json(payload: SaveDocumentExtractionDraftInput, target_dir: Path) -> Path:
    """Write the payload as JSON for inspection. Returns the path."""
    target_dir.mkdir(parents=True, exist_ok=True)
    out = target_dir / f"{payload.ingestion_id}.draft.json"
    out.write_text(
        json.dumps(payload.to_graphql(), ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    return out
