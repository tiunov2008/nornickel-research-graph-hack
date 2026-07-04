from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field

from ..common_types import EntityType, RelationType


class ExtractedEntity(BaseModel):
    temp_id: str = Field(
        description="Temporary entity id inside one extraction result, for example e1."
    )
    type: EntityType
    name: str
    description: str | None = None
    aliases: list[str] = Field(default_factory=list)
    properties: dict[str, Any] = Field(default_factory=dict)
    confidence: float = Field(default=0.7, ge=0.0, le=1.0)


class ExtractedMention(BaseModel):
    entity_temp_id: str
    text: str
    context: str | None = None
    chunk_index: int | None = Field(default=None, ge=1)
    start_char: int | None = Field(default=None, ge=0)
    end_char: int | None = Field(default=None, ge=0)


class ExtractedRelation(BaseModel):
    source_temp_id: str
    target_temp_id: str
    type: RelationType
    evidence: str | None = None
    properties: dict[str, Any] = Field(default_factory=dict)
    confidence: float = Field(default=0.7, ge=0.0, le=1.0)


class ExtractionResult(BaseModel):
    entities: list[ExtractedEntity] = Field(default_factory=list)
    mentions: list[ExtractedMention] = Field(default_factory=list)
    relations: list[ExtractedRelation] = Field(default_factory=list)
