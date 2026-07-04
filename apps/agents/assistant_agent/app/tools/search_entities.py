from __future__ import annotations

from pathlib import Path

from shared.graphql import CANONICAL_ENTITY_TYPES, GraphQLClient, normalize_entity_type
from assistant_agent.app.config import config


PROMPT_PATH = Path(__file__).resolve().parents[2] / "prompts" / "graph_search.md"
GRAPH_SEARCH_PROMPT = PROMPT_PATH.read_text(encoding="utf-8").strip()

def normalize_types(types: str | list[str] | None) -> list[str] | None:
    if not types:
        return None

    raw_types = (
        [item.strip() for item in types.split(",")]
        if isinstance(types, str)
        else types
    )
    normalized = [normalize_entity_type(item) for item in raw_types if item]

    return normalized or None


def search_entities(
    query: str,
    types: str | list[str] | None = None,
    limit: int = 10,
):
    client = GraphQLClient(
        endpoint=config.graphql_endpoint,
        timeout_seconds=config.graphql_timeout_seconds,
    )
    graph_types = normalize_types(types)
    results = client.search_entities(query=query, types=graph_types, limit=limit)

    return {
        "data": {
            "query": query,
            "types": graph_types,
            "results": [item.to_tool_payload() for item in results],
        },
    }


def graph_search(query: str, types: str = ""):
    return search_entities(query=query, types=types, limit=30)


graph_search_desc = {
    "name": "graph_search",
    "description": GRAPH_SEARCH_PROMPT,
    "input_schema": {
        "type": "object",
        "properties": {
            "query": {
                "type": "string",
                "description": "Search query across graph entities, for example: 'Ni'",
            },
            "types": {
                "type": "string",
                "description": f"Comma-separated entity types: {', '.join(CANONICAL_ENTITY_TYPES)}",
            },
        },
        "required": ["query"],
        "additionalProperties": False,
    },
}
