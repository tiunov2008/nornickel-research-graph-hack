"""Match a candidate extracted entity against the existing graph via
the shared `searchEntities` GraphQL operation.

The orchestration of one search per candidate + threshold logic lives in
`deduplicator.py`. This module is a tiny per-entity match routine that
returns the raw `EntityMatch` list (or empty if search fails).
"""

from __future__ import annotations

from ..common_types import EntityType
from apps.agents.shared.graphql.client import GraphQLClient
from apps.agents.shared.graphql.types import EntityMatch


def match_entity_to_graph(
    *,
    graphql_client: GraphQLClient,
    label: str,
    type_: EntityType | str | None,
    aliases: list[str] | None = None,
    limit: int = 5,
) -> list[EntityMatch]:
    """Run a single `searchEntities` query per significant candidate.

    Per spec 003 FR-007 / SC-004: one search per candidate, dedup threshold
    applied to scores[0]. If the search fails the caller MUST treat the
    candidate as new (no `existingEntityId`) and surface a warning — not
    raise — so the pipeline still produces an extraction result.
    """
    query = label.strip()
    if aliases:
        query = " ".join([*aliases, label])

    types: list[str] | None
    if isinstance(type_, EntityType):
        types = [type_.value]
    elif isinstance(type_, str):
        types = [type_]
    else:
        types = None

    try:
        return graphql_client.search_entities(
            query=query,
            types=types,
            limit=limit,
        )
    except Exception:
        # Per spec 003 NFR-002 + SC-005: never let dedup kill the pipeline.
        # Surface as a warning upstream; return no matches here.
        return []
