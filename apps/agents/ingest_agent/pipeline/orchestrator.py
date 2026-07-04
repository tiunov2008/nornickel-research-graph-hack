"""Pipeline orchestrator: wires parser -> chunker -> LLM extract ->
validation -> dedup -> draft builder -> GraphQL save.

Per spec 003 §5 + §FR-001 .. FR-014:
- parser picks PDF / DOCX based on file name
- chunks carry page / section_title / chunk_index
- one LLM call per chunk (with one retry on invalid JSON)
- pydantic validation BEFORE any GraphQL call
- one `searchEntities` per significant candidate (dedup)
- one `saveDocumentExtractionDraft` per successful run (with dry-run
  fallback if backend raises "not implemented")
- retry only network / 5xx errors
- stable internal error codes for every failure mode
"""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

from werkzeug.datastructures import FileStorage

from apps.agents.shared.graphql.client import GraphQLClient
from apps.agents.shared.llm.client import LLMConfig, OpenAILLMClient
from apps.agents.shared.llm.client import LLMClientError

from ..common_types import DocumentType
from ..config import IngestAgentConfig
from ..draft.draft_builder import (
    DRY_RUN_STATUS,
    build_draft_payload,
    generate_local_ids,
    save_draft_two_step,
    serialise_to_json,
)
from ..draft.draft_serializer import (
    attachment_to_graphql,
    encode_file_for_upload,
)
from ..documents.loader import load_chunks
from ..errors import (
    DraftSaveNotImplementedError,
    ExtractionFailedError,
    IngestAgentError,
    LLMUnavailableError,
    ValidationFailedError,
)
from ..extraction.extractor import DocumentExtractor
from ..matching.deduplicator import run_dedup
from .types import (
    ExtractionResult,
    ExtractedEntity as PipelineExtractedEntity,
    ExtractedRelation as PipelineExtractedRelation,
    PipelineWarning,
)
from ..storage.uploads import save_upload_file


LOG = logging.getLogger("ingest_agent")


class IngestOrchestrator:
    """Run one document through the ingest pipeline.

    Initialise once per Flask request, or reuse across requests.
    """

    def __init__(self, config: IngestAgentConfig) -> None:
        self.config = config
        self.llm_client = OpenAILLMClient(
            LLMConfig(
                api_key=config.api_key or "",
                base_url=config.base_url,
                project=config.folder_id,
                model=config.llm_model,
                timeout_seconds=60.0,
            )
        ) if config.api_key else None
        self.extractor = DocumentExtractor(config, llm_client=self.llm_client)
        self.graphql_client = GraphQLClient(
            endpoint=config.graphql_endpoint,
            token=config.graphql_token,
            timeout_seconds=60.0,
        )

    def ingest_document(
        self,
        file: FileStorage,
        *,
        mode: str = "auto",
    ) -> dict[str, Any]:
        """One document ingestion run. Returns a JSON-serialisable dict."""
        try:
            saved_path, document_type = save_upload_file(
                file=file,
                upload_dir=self.config.upload_dir,
            )
            return self.ingest_local_path(saved_path, document_type, mode=mode)
        except IngestAgentError as error:
            return _serialise_error(error)

    def ingest_local_path(
        self,
        path: Path,
        document_type: DocumentType,
        *,
        mode: str = "auto",
    ) -> dict[str, Any]:
        try:
            chunks, parse_warnings = load_chunks(path, document_type)
        except FileNotFoundError as error:
            return _serialise_error(IngestAgentError(str(error)))
        except IngestAgentError as error:
            LOG.warning("ingest: chunking failed: %s", error.safe_message)
            return _serialise_error(error)

        if not chunks:
            return _serialise_error(
                ExtractionFailedError("No chunks extracted from document"),
            )

        try:
            extraction = self.extractor.extract_from_chunks(
                [chunk.text for chunk in chunks],
            )
        except LLMClientError as error:
            LOG.warning("ingest: LLM call failed: %s", error)
            return _serialise_error(LLMUnavailableError(str(error)))
        except IngestAgentError as error:
            LOG.warning("ingest: extraction failed: %s", error.safe_message)
            return _serialise_error(error)

        ingested_entities = _convert_entities(extraction.entities, chunks)
        ingested_relations = _convert_relations(extraction.relations, chunks)

        warnings: list[PipelineWarning] = list(parse_warnings)

        ingestion_id, uploaded_file_id = generate_local_ids(path)

        valid_relations = ingested_relations
        try:
            dedup_map, dedup_warnings = run_dedup(
                candidates=ingested_entities,
                graphql_client=self.graphql_client,
            )
        except IngestAgentError as error:
            LOG.warning("ingest: dedup failed: %s", error.safe_message)
            dedup_map = {}
            dedup_warnings = []

        warnings.extend(dedup_warnings)
        entities_with_dedup = [
            (entity, dedup_map.get(entity.temp_id) or _empty_dedup())
            for entity in ingested_entities
        ]

        try:
            payload, validation_warnings = build_draft_payload(
                ingestion_id=ingestion_id,
                uploaded_file_id=uploaded_file_id,
                document_type=document_type,
                entities_with_dedup=entities_with_dedup,
                relations=valid_relations,
                warnings=warnings,
                document_meta={
                    "title": path.stem,
                    "language": None,
                    "summary": None,
                },
            )
        except IngestAgentError as error:
            return _serialise_error(ValidationFailedError(str(error)))

        all_warnings = list(validation_warnings)

        if validation_warnings and any(
            warning.severity == "CRITICAL" for warning in validation_warnings
        ):
            all_warnings.append(
                PipelineWarning(
                    code="VALIDATION_FAILED",
                    message="One or more CRITICAL validation issues were detected",
                    severity="CRITICAL",
                )
            )

        try:
            attachment = encode_file_for_upload(
                path,
                uploaded_file_id=uploaded_file_id,
            )
        except FileNotFoundError as error:
            return _serialise_error(IngestAgentError(str(error)))

        attachments_dir = Path(self.config.upload_dir) / "drafts"
        attachment_payload = attachment_to_graphql(attachment)

        try:
            status, summary, preview = save_draft_two_step(
                payload=payload,
                graphql_client=self.graphql_client,
                attachment_payload=attachment_payload,
                dry_run=(mode == "dry_run"),
                on_dry_run_serialise=lambda p: serialise_to_json(
                    p, attachments_dir
                ),
            )
        except DraftSaveNotImplementedError:
            # save_draft_two_step already degrades to dry-run internally
            # when the backend raises "not implemented", but if a future
            # caller re-raises we still want a clean error envelope.
            return _serialise_error(DraftSaveNotImplementedError())
        except IngestAgentError as error:
            return _serialise_error(error)

        if status == DRY_RUN_STATUS:
            all_warnings.append(
                PipelineWarning(
                    code="DRAFT_SAVE_NOT_IMPLEMENTED",
                    message=(
                        "shared saveDocumentExtractionDraft is not implemented "
                        "yet; payload was serialized locally"
                    ),
                    severity="WARNING",
                )
            )

        matched_count = sum(
            1
            for _, result in entities_with_dedup
            if result.existing_entity_id is not None
        )
        new_candidate_count = len(entities_with_dedup) - matched_count

        result = ExtractionResult(
            status=status,
            ingestion_id=ingestion_id,
            uploaded_file_id=uploaded_file_id,
            summary=summary,
            extracted_entity_count=len(payload.entities),
            extracted_relation_count=len(payload.relations),
            matched_entity_count=matched_count,
            new_entity_candidate_count=new_candidate_count,
            warnings=all_warnings,
            preview=preview,
        )

        return result.model_dump(mode="json")


def _empty_dedup():
    from apps.agents.ingest_agent.matching.deduplicator import DedupResult

    return DedupResult(existing_entity_id=None, warnings=[])


def _find_chunk(
    chunks: list,
    *,
    page: int | None,
    chunk_index: int | None,
):
    """Pick the chunk whose `chunk_index` matches, or fall back by page."""
    if chunk_index is not None:
        for chunk in chunks:
            if chunk.chunk_index == chunk_index:
                return chunk
    if page is not None:
        for chunk in chunks:
            if chunk.page == page:
                return chunk
    return chunks[0] if chunks else None


def _convert_entities(raw_entities, chunks):
    converted = []
    for index, entity in enumerate(raw_entities, start=1):
        chunk = _find_chunk(
            chunks,
            page=None,
            chunk_index=getattr(entity, "chunk_index", None),
        )
        converted.append(
            PipelineExtractedEntity(
                temp_id=entity.temp_id or f"e{index}",
                type=entity.type,
                label=getattr(entity, "label", None) or entity.name,
                description=entity.description,
                aliases=list(entity.aliases or []),
                confidence=entity.confidence,
                chunk_index=chunk.chunk_index if chunk else index,
                page=chunk.page if chunk else None,
                section_title=chunk.section_title if chunk else None,
                quote=getattr(entity, "evidence", None)
                    or getattr(entity, "text", None)
                    or (chunk.text[:160] if chunk else ""),
                attributes=dict(entity.properties or {}),
            )
        )
    return converted


def _convert_relations(raw_relations, chunks):
    converted = []
    for index, relation in enumerate(raw_relations, start=1):
        chunk = _find_chunk(
            chunks,
            page=None,
            chunk_index=getattr(relation, "chunk_index", None),
        )
        converted.append(
            PipelineExtractedRelation(
                temp_id=getattr(relation, "temp_id", None) or f"r{index}",
                type=relation.type,
                from_temp_id=relation.source_temp_id,
                to_temp_id=relation.target_temp_id,
                confidence=relation.confidence,
                chunk_index=chunk.chunk_index if chunk else index,
                page=chunk.page if chunk else None,
                section_title=chunk.section_title if chunk else None,
                quote=relation.evidence or (chunk.text[:160] if chunk else ""),
                attributes=dict(relation.properties or {}),
            )
        )
    return converted


def _serialise_error(error: IngestAgentError) -> dict[str, Any]:
    return {
        "status": "error",
        "errorCode": error.code,
        "message": error.safe_message,
        "warnings": [],
    }
