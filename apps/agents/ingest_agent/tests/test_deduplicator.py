"""Tests for the dedup threshold logic (spec 003 FR-008 / SC-009).

Pure-Python tests — no GraphQL calls. `EntityMatch.score` is the only
attribute the threshold logic reads.
"""

from apps.agents.ingest_agent.common_types import EntityType
from apps.agents.ingest_agent.matching.deduplicator import (
    DEFAULT_THRESHOLD,
    deduplicate,
    get_threshold,
)
from apps.agents.ingest_agent.pipeline.types import ExtractedEntity
from apps.agents.shared.graphql.types import EntityMatch


def _candidate(label: str = "Nickel", temp_id: str = "e1") -> ExtractedEntity:
    return ExtractedEntity(
        temp_id=temp_id,
        type=EntityType.MATERIAL,
        label=label,
        confidence=0.9,
        chunk_index=1,
        page=1,
        quote="nickel",
        aliases=[],
    )


def test_get_threshold_default_is_0_7(monkeypatch):
    monkeypatch.delenv("DEDUP_MATCH_THRESHOLD", raising=False)
    assert get_threshold() == DEFAULT_THRESHOLD == 0.7


def test_get_threshold_env_override(monkeypatch):
    monkeypatch.setenv("DEDUP_MATCH_THRESHOLD", "0.55")
    assert get_threshold() == 0.55


def test_get_threshold_ignores_invalid(monkeypatch):
    monkeypatch.setenv("DEDUP_MATCH_THRESHOLD", "banana")
    assert get_threshold() == 0.7


def test_deduplicate_sets_existing_id_when_top_score_meets_threshold():
    candidate = _candidate()
    matches = [
        EntityMatch(id="m1", type="Material", label="Nickel", score=0.92),
        EntityMatch(id="m2", type="Material", label="Nickelite", score=0.10),
    ]
    result = deduplicate(candidate, matches, threshold=0.7)
    assert result.existing_entity_id == "m1"
    assert result.warnings == []


def test_deduplicate_emits_warning_when_second_match_close_to_threshold():
    candidate = _candidate()
    matches = [
        EntityMatch(id="m1", type="Material", label="Nickel", score=0.92),
        EntityMatch(id="m2", type="Material", label="Nickelite", score=0.65),
    ]
    result = deduplicate(candidate, matches, threshold=0.7)
    assert result.existing_entity_id == "m1"
    assert len(result.warnings) == 1
    assert result.warnings[0].code == "DUPLICATE_CANDIDATES"
    assert result.warnings[0].severity == "WARNING"


def test_deduplicate_returns_none_when_score_below_threshold():
    candidate = _candidate()
    matches = [
        EntityMatch(id="m1", type="Material", label="Iron", score=0.4),
    ]
    result = deduplicate(candidate, matches, threshold=0.7)
    assert result.existing_entity_id is None
    assert result.warnings == []


def test_deduplicate_returns_none_when_no_matches():
    candidate = _candidate()
    result = deduplicate(candidate, [], threshold=0.7)
    assert result.existing_entity_id is None
    assert result.warnings == []


def test_deduplicate_returns_none_when_score_is_none():
    candidate = _candidate()
    matches = [
        EntityMatch(id="m1", type="Material", label="Nickel", score=None),
    ]
    result = deduplicate(candidate, matches, threshold=0.7)
    assert result.existing_entity_id is None
