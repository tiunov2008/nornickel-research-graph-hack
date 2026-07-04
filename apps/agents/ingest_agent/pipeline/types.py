"""Internal pipeline types: chunks, drafts, warnings.

These are the Python-side aggregates returned by the pipeline. They are NOT
the same shapes as the GraphQL contract types in `draft/contract_schemas.py`
— they predate dedup / draft assembly and carry pipeline-internal ids
(`chunk_index`, `page`, `temp_id`). Final mapping happens in
`draft/draft_builder.py` and conforms to `contracts/extraction-preview.md`.
"""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel, ConfigDict, Field

from ..common_types import EntityType, RelationType
from ..draft.contract_schemas import WarningSeverity


class PipelineChunk(BaseModel):
    """An atomic slice of the source document.

    `page` MUST be set for PDF chunks; `section_title` MUST be set for DOCX
    chunks (per contracts/extraction-preview.md §4).
    """

    model_config = ConfigDict(extra="ignore")

    text: str
    page: int | None = None
    section_title: str | None = None
    chunk_index: int
    locator: str | None = None


class ExtractedEntity(BaseModel):
    """A candidate entity produced by the LLM extractor."""

    model_config = ConfigDict(extra="ignore")

    temp_id: str
    type: EntityType
    label: str
    description: str | None = None
    aliases: list[str] = Field(default_factory=list)
    confidence: float = Field(ge=0.0, le=1.0)
    chunk_index: int
    page: int | None = None
    section_title: str | None = None
    quote: str | None = None
    attributes: dict[str, Any] | None = None


class ExtractedRelation(BaseModel):
    """A candidate relation produced by the LLM extractor."""

    model_config = ConfigDict(extra="ignore")

    temp_id: str
    type: RelationType
    from_temp_id: str
    to_temp_id: str
    confidence: float = Field(ge=0.0, le=1.0)
    chunk_index: int
    page: int | None = None
    section_title: str | None = None
    quote: str | None = None
    attributes: dict[str, Any] | None = None


class PipelineWarning(BaseModel):
    """A pipeline-internal warning; later mapped to ExtractionWarningInput."""

    model_config = ConfigDict(extra="ignore")

    code: str
    message: str
    severity: WarningSeverity
    page: int | None = None
    chunk_index: int | None = None


class ExtractionResult(BaseModel):
    """Final pipeline result.

    This is what the orchestrator returns to the caller (and what HTTP layer
    serialises). It carries the locally-computed counts; in `full` mode these
    may be reconciled with the backend-reported counts (see contracts §6).
    """

    model_config = ConfigDict(extra="ignore")

    status: str
    ingestion_id: str
    uploaded_file_id: str
    summary: str | None = None
    extracted_entity_count: int = 0
    extracted_relation_count: int = 0
    matched_entity_count: int = 0
    new_entity_candidate_count: int = 0
    warnings: list[PipelineWarning] = Field(default_factory=list)
    preview: dict[str, Any] | None = None
    error_code: str | None = None
    message: str | None = None


__all__ = [
    "PipelineChunk",
    "ExtractedEntity",
    "ExtractedRelation",
    "PipelineWarning",
    "ExtractionResult",
]
