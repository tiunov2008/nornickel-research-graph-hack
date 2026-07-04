"""Deduplication step using shared `searchEntities`.

Per spec 003 FR-008 / SC-009:
- `score[0] >= DEDUP_MATCH_THRESHOLD` -> set `existing_entity_id` from top match
- additional `score[1] >= DEDUP_MATCH_THRESHOLD - 0.1` -> emit DUPLICATE_CANDIDATES warning
- threshold is env-configurable via `DEDUP_MATCH_THRESHOLD`
"""

from __future__ import annotations

import os
from dataclasses import dataclass

from apps.agents.shared.graphql.client import GraphQLClient
from apps.agents.shared.graphql.types import EntityMatch

from ..common_types import EntityType
from ..pipeline.types import ExtractedEntity, PipelineWarning
from .entity_matcher import match_entity_to_graph


DEFAULT_THRESHOLD = 0.7
SECONDARY_THRESHOLD_OFFSET = 0.1


def get_threshold() -> float:
    """Read `DEDUP_MATCH_THRESHOLD` from env, falling back to 0.7 default."""
    raw = os.getenv("DEDUP_MATCH_THRESHOLD")
    if raw is None or not raw.strip():
        return DEFAULT_THRESHOLD
    try:
        value = float(raw)
    except ValueError:
        return DEFAULT_THRESHOLD
    if value < 0.0 or value > 1.0:
        return DEFAULT_THRESHOLD
    return value


@dataclass(frozen=True)
class DedupResult:
    """Result of applying dedup threshold logic to one candidate entity."""

    existing_entity_id: str | None
    warnings: list[PipelineWarning]


def deduplicate(
    candidate: ExtractedEntity,
    matches: list[EntityMatch],
    *,
    threshold: float | None = None,
    secondary_offset: float = SECONDARY_THRESHOLD_OFFSET,
) -> DedupResult:
    """Apply DEDUP_MATCH_THRESHOLD rules to a candidate + its search hits."""
    effective_threshold = threshold if threshold is not None else get_threshold()

    warnings: list[PipelineWarning] = []

    if not matches:
        return DedupResult(existing_entity_id=None, warnings=warnings)

    top_score = matches[0].score
    if top_score is None or top_score < effective_threshold:
        return DedupResult(existing_entity_id=None, warnings=warnings)

    matched = matches[0]

    if (
        len(matches) > 1
        and matches[1].score is not None
        and matches[1].score >= effective_threshold - secondary_offset
    ):
        warnings.append(
            PipelineWarning(
                code="DUPLICATE_CANDIDATES",
                message=(
                    f"Candidate '{candidate.label}' matches "
                    f"{min(len(matches), 2)} existing entities, top score="
                    f"{top_score:.2f}"
                ),
                severity="WARNING",
                chunk_index=candidate.chunk_index,
                page=candidate.page,
            )
        )

    return DedupResult(existing_entity_id=matched.id, warnings=warnings)


def run_dedup(
    *,
    candidates: list[ExtractedEntity],
    graphql_client: GraphQLClient,
) -> tuple[dict[str, DedupResult], list[PipelineWarning]]:
    """Drive search + threshold logic for every significant candidate.

    Each candidate gets exactly one `searchEntities` call (SC-004).
    """
    threshold = get_threshold()
    results: dict[str, DedupResult] = {}
    all_warnings: list[PipelineWarning] = []

    for candidate in candidates:
        matches = match_entity_to_graph(
            graphql_client=graphql_client,
            label=candidate.label,
            type_=candidate.type,
            aliases=candidate.aliases,
        )
        result = deduplicate(candidate, matches, threshold=threshold)
        if result.warnings:
            all_warnings.extend(result.warnings)
        if not matches and candidate.type in (
            EntityType.MATERIAL,
            EntityType.PROCESS,
            EntityType.EQUIPMENT,
            EntityType.PROPERTY,
            EntityType.EXPERIMENT,
            EntityType.PUBLICATION,
            EntityType.EXPERT,
            EntityType.FACILITY,
        ):
            all_warnings.append(
                PipelineWarning(
                    code="DEDUP_NO_RESPONSE",
                    message=(
                        f"No search response for candidate '{candidate.label}'"
                    ),
                    severity="INFO",
                    chunk_index=candidate.chunk_index,
                    page=candidate.page,
                )
            )
        results[candidate.temp_id] = result

    return results, all_warnings
