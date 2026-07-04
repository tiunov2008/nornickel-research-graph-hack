"""Pyantic validation for the assembled draft payload (spec 003 FR-006 / SC-002).

Runs BEFORE the GraphQL save. CRITICAL validation failures do NOT block the
draft save, but they become CRITICAL warnings on the draft payload so the
backend sees them.
"""

from __future__ import annotations

from typing import Iterable

from ..pipeline.types import ExtractedEntity, ExtractedRelation, PipelineWarning
from .contract_schemas import ExtractedEntityInput, ExtractedRelationInput


def build_entity_warnings(
    entities: Iterable[ExtractedEntity],
) -> list[PipelineWarning]:
    """Turn unsanitised extraction results into `ExtractedEntityInput` candidates
    plus per-entity PipelineWarnings (LOW_CONFIDENCE, MISSING_EVIDENCE, etc).
    """
    valid: list[ExtractedEntityInput] = []
    warnings: list[PipelineWarning] = []
    needs_warning: list[tuple[ExtractedEntity, PipelineWarning]] = []

    for entity in entities:
        evidence_locators: list[str] = []
        if entity.page is not None:
            evidence_locators.append(f"page:{entity.page}")
        if entity.section_title:
            evidence_locators.append(f"section:{entity.section_title}")
        if entity.chunk_index is not None:
            evidence_locators.append(f"chunk:{entity.chunk_index}")
        locator = " | ".join(evidence_locators) if evidence_locators else None

        if not entity.label.strip():
            warnings.append(
                PipelineWarning(
                    code="MISSING_EVIDENCE",
                    message=f"Entity {entity.temp_id} has no label",
                    severity="CRITICAL",
                    page=entity.page,
                    chunk_index=entity.chunk_index,
                )
            )
            continue

        try:
            candidate = ExtractedEntityInput(
                clientId=entity.temp_id,
                existingEntityId=None,
                type=entity.type,
                label=entity.label,
                aliases=entity.aliases,
                description=entity.description,
                confidence=entity.confidence,
                evidence={
                    "page": entity.page,
                    "sectionTitle": entity.section_title,
                    "chunkIndex": entity.chunk_index,
                    "quote": entity.quote,
                    "locator": locator,
                },
                attributes=entity.attributes,
            )
        except Exception as error:
            warnings.append(
                PipelineWarning(
                    code="VALIDATION_FAILED",
                    message=(
                        f"Entity '{entity.label}' failed validation: {error}"
                    ),
                    severity="CRITICAL",
                    page=entity.page,
                    chunk_index=entity.chunk_index,
                )
            )
            continue

        if entity.confidence < 0.5:
            needs_warning.append(
                (
                    entity,
                    PipelineWarning(
                        code="LOW_CONFIDENCE_ENTITY",
                        message=(
                            f"Entity '{entity.label}' has confidence "
                            f"{entity.confidence:.2f}"
                        ),
                        severity="WARNING",
                        page=entity.page,
                        chunk_index=entity.chunk_index,
                    ),
                )
            )

        if not entity.quote:
            needs_warning.append(
                (
                    entity,
                    PipelineWarning(
                        code="MISSING_EVIDENCE",
                        message=(
                            f"Entity '{entity.label}' carries no quote"
                        ),
                        severity="INFO",
                        page=entity.page,
                        chunk_index=entity.chunk_index,
                    ),
                )
            )

        valid.append(candidate)

    for _, warning in needs_warning:
        warnings.append(warning)

    return valid, warnings


def build_relation_warnings(
    relations: Iterable[ExtractedRelation],
    valid_temp_ids: set[str],
) -> list[PipelineWarning]:
    """Validate relations: from/to must reference a known candidate.

    Mismatched or missing references become CRITICAL warnings.
    """
    valid: list[ExtractedRelationInput] = []
    warnings: list[PipelineWarning] = []

    for relation in relations:
        evidence_locators: list[str] = []
        if relation.page is not None:
            evidence_locators.append(f"page:{relation.page}")
        if relation.section_title:
            evidence_locators.append(f"section:{relation.section_title}")
        if relation.chunk_index is not None:
            evidence_locators.append(f"chunk:{relation.chunk_index}")
        locator = " | ".join(evidence_locators) if evidence_locators else None

        from_ok = relation.from_temp_id in valid_temp_ids
        to_ok = relation.to_temp_id in valid_temp_ids

        if not from_ok:
            warnings.append(
                PipelineWarning(
                    code="RELATION_REFERENCES_UNKNOWN_ID",
                    message=(
                        f"Relation {relation.temp_id} references unknown "
                        f"source id {relation.from_temp_id}"
                    ),
                    severity="CRITICAL",
                    page=relation.page,
                    chunk_index=relation.chunk_index,
                )
            )
        if not to_ok:
            warnings.append(
                PipelineWarning(
                    code="RELATION_REFERENCES_UNKNOWN_ID",
                    message=(
                        f"Relation {relation.temp_id} references unknown "
                        f"target id {relation.to_temp_id}"
                    ),
                    severity="CRITICAL",
                    page=relation.page,
                    chunk_index=relation.chunk_index,
                )
            )
            continue

        try:
            valid.append(
                ExtractedRelationInput(
                    clientId=relation.temp_id,
                    type=relation.type,
                    fromClientId=relation.from_temp_id,
                    toClientId=relation.to_temp_id,
                    confidence=relation.confidence,
                    evidence={
                        "page": relation.page,
                        "sectionTitle": relation.section_title,
                        "chunkIndex": relation.chunk_index,
                        "quote": relation.quote,
                        "locator": locator,
                    },
                    attributes=relation.attributes,
                )
            )
        except Exception as error:
            warnings.append(
                PipelineWarning(
                    code="VALIDATION_FAILED",
                    message=(
                        f"Relation '{relation.type.value}' failed "
                        f"validation: {error}"
                    ),
                    severity="CRITICAL",
                    page=relation.page,
                    chunk_index=relation.chunk_index,
                )
            )

    return valid, warnings
