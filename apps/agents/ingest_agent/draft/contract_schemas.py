"""Pydantic schemas matching `apps/agents/ingest_agent/contracts/extraction-preview.md`.

These mirror the GraphQL input types SaveDocumentExtractionDraftInput /
ExtractedEntityInput / ExtractedRelationInput / EvidenceInput /
ExtractionWarningInput.

They form the boundary between the Python extraction pipeline and the
shared GraphQL `saveDocumentExtractionDraft` mutation.
"""

from __future__ import annotations

from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field

from ..common_types import DocumentType, EntityType, RelationType


WarningSeverity = Literal["INFO", "WARNING", "CRITICAL"]


class EvidenceInput(BaseModel):
    """Locator carried by every extracted entity/relation.

    For numerical values `quote` MUST be populated (FR-006 / SC-002).
    """

    model_config = ConfigDict(extra="ignore")

    page: int | None = None
    section_title: str | None = Field(default=None, alias="sectionTitle")
    chunk_index: int | None = Field(default=None, alias="chunkIndex")
    quote: str | None = None
    locator: str | None = None

    def to_graphql(self) -> dict[str, Any]:
        payload: dict[str, Any] = {}
        if self.page is not None:
            payload["page"] = self.page
        if self.section_title is not None:
            payload["sectionTitle"] = self.section_title
        if self.chunk_index is not None:
            payload["chunkIndex"] = self.chunk_index
        if self.quote is not None:
            payload["quote"] = self.quote
        if self.locator is not None:
            payload["locator"] = self.locator
        return payload


class ExtractedEntityInput(BaseModel):
    """GraphQL `ExtractedEntityInput`-equivalent payload item."""

    model_config = ConfigDict(extra="ignore")

    client_id: str = Field(alias="clientId")
    existing_entity_id: str | None = Field(default=None, alias="existingEntityId")
    type: EntityType
    label: str
    aliases: list[str] = Field(default_factory=list)
    description: str | None = None
    confidence: float = Field(ge=0.0, le=1.0)
    evidence: EvidenceInput
    attributes: dict[str, Any] | None = None

    def to_graphql(self) -> dict[str, Any]:
        payload: dict[str, Any] = {
            "clientId": self.client_id,
            "type": self.type.value,
            "label": self.label,
            "confidence": self.confidence,
            "evidence": self.evidence.to_graphql(),
        }
        if self.existing_entity_id is not None:
            payload["existingEntityId"] = self.existing_entity_id
        if self.aliases:
            payload["aliases"] = list(self.aliases)
        if self.description is not None:
            payload["description"] = self.description
        if self.attributes is not None:
            payload["attributes"] = self.attributes
        return payload


class ExtractedRelationInput(BaseModel):
    """GraphQL `ExtractedRelationInput`-equivalent payload item.

    `fromClientId`/`toClientId` are used for local candidates; `fromEntityId` /
    `toEntityId` are used to point at existing graph entities matched via
    dedup. CRITICAL validation failure when both pairs are mixed (contracts §3)
    is enforced separately at draft-validation time.
    """

    model_config = ConfigDict(extra="ignore")

    client_id: str = Field(alias="clientId")
    type: RelationType
    from_client_id: str | None = Field(default=None, alias="fromClientId")
    to_client_id: str | None = Field(default=None, alias="toClientId")
    from_entity_id: str | None = Field(default=None, alias="fromEntityId")
    to_entity_id: str | None = Field(default=None, alias="toEntityId")
    confidence: float = Field(ge=0.0, le=1.0)
    evidence: EvidenceInput
    attributes: dict[str, Any] | None = None

    def to_graphql(self) -> dict[str, Any]:
        payload: dict[str, Any] = {
            "clientId": self.client_id,
            "type": self.type.value,
            "confidence": self.confidence,
            "evidence": self.evidence.to_graphql(),
        }
        if self.from_client_id is not None:
            payload["fromClientId"] = self.from_client_id
        if self.to_client_id is not None:
            payload["toClientId"] = self.to_client_id
        if self.from_entity_id is not None:
            payload["fromEntityId"] = self.from_entity_id
        if self.to_entity_id is not None:
            payload["toEntityId"] = self.to_entity_id
        if self.attributes is not None:
            payload["attributes"] = self.attributes
        return payload


class ExtractedDocumentInput(BaseModel):
    """GraphQL `ExtractedDocumentInput`-equivalent payload item."""

    model_config = ConfigDict(extra="ignore", populate_by_name=True)

    title: str | None = None
    document_type: DocumentType = Field(alias="documentType")
    language: str | None = None
    year: int | None = None
    authors: list[str] = Field(default_factory=list)
    abstract: str | None = None
    summary: str | None = None

    def to_graphql(self) -> dict[str, Any]:
        payload: dict[str, Any] = {"documentType": self.document_type.value}
        if self.title is not None:
            payload["title"] = self.title
        if self.language is not None:
            payload["language"] = self.language
        if self.year is not None:
            payload["year"] = self.year
        if self.authors:
            payload["authors"] = list(self.authors)
        if self.abstract is not None:
            payload["abstract"] = self.abstract
        if self.summary is not None:
            payload["summary"] = self.summary
        return payload


class ExtractionWarningInput(BaseModel):
    """GraphQL `ExtractionWarningInput`-equivalent payload item."""

    model_config = ConfigDict(extra="ignore")

    code: str
    message: str
    severity: WarningSeverity
    page: int | None = None
    chunk_index: int | None = Field(default=None, alias="chunkIndex")

    def to_graphql(self) -> dict[str, Any]:
        payload: dict[str, Any] = {
            "code": self.code,
            "message": self.message,
            "severity": self.severity,
        }
        if self.page is not None:
            payload["page"] = self.page
        if self.chunk_index is not None:
            payload["chunkIndex"] = self.chunk_index
        return payload


class SaveDocumentExtractionDraftInput(BaseModel):
    """Top-level GraphQL `SaveDocumentExtractionDraftInput` payload."""

    model_config = ConfigDict(extra="ignore", populate_by_name=True)

    ingestion_id: str = Field(alias="ingestionId")
    uploaded_file_id: str = Field(alias="uploadedFileId")
    document: ExtractedDocumentInput
    entities: list[ExtractedEntityInput]
    relations: list[ExtractedRelationInput]
    warnings: list[ExtractionWarningInput] = Field(default_factory=list)

    def to_graphql(self) -> dict[str, Any]:
        return {
            "ingestionId": self.ingestion_id,
            "uploadedFileId": self.uploaded_file_id,
            "document": self.document.to_graphql(),
            "entities": [entity.to_graphql() for entity in self.entities],
            "relations": [relation.to_graphql() for relation in self.relations],
            "warnings": [warning.to_graphql() for warning in self.warnings],
        }


__all__ = [
    "EvidenceInput",
    "ExtractedEntityInput",
    "ExtractedRelationInput",
    "ExtractedDocumentInput",
    "ExtractionWarningInput",
    "SaveDocumentExtractionDraftInput",
    "WarningSeverity",
]
