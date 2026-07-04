"""Marker package for ingestion dedup."""

from .deduplicator import (
    DEFAULT_THRESHOLD,
    DedupResult,
    deduplicate,
    get_threshold,
    run_dedup,
)
from .entity_matcher import match_entity_to_graph

__all__ = [
    "DEFAULT_THRESHOLD",
    "DedupResult",
    "deduplicate",
    "get_threshold",
    "run_dedup",
    "match_entity_to_graph",
]
