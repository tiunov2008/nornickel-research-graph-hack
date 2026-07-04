from __future__ import annotations

from pathlib import Path

from shared.graphql import CANONICAL_ENTITY_TYPES, GraphQLClient, normalize_entity_type
from assistant_agent.app.config import config


GET_ENTITY_BY_ID_PROMPT = (
    Path(__file__).resolve().parents[2] / "prompts" / "get_entity_by_id.md"
).read_text(encoding="utf-8").strip()
GET_ENTITY_RELATIONS_PROMPT = (
    Path(__file__).resolve().parents[2] / "prompts" / "get_entity_relations.md"
).read_text(encoding="utf-8").strip()

def get_entity_graph(type: str, id: str, depth: int = 1):
    entity_type = normalize_entity_type(type)
    client = GraphQLClient(
        endpoint=config.graphql_endpoint,
        timeout_seconds=config.graphql_timeout_seconds,
    )
    payload = client.get_entity_graph(
        entity_type=entity_type,
        entity_id=id,
        depth=depth,
    )

    return {
        "data": {
            "type": entity_type,
            "id": id,
            **payload.to_tool_payload(),
        },
    }


def get_entity_by_id(type: str, id: str):
    if not type:
        raise ValueError("Type is required")
    if not id:
        raise ValueError("Id is required")

    return get_entity_graph(type=type, id=id, depth=1)


def get_entity_relations(type: str, id: str):
    if not type:
        raise ValueError("Type is required")
    if not id:
        raise ValueError("Id is required")

    return get_entity_graph(type=type, id=id, depth=1)


get_entity_by_id_desc = {
    "name": "get_entity_by_id",
    "description": GET_ENTITY_BY_ID_PROMPT,
    "input_schema": {
        "type": "object",
        "properties": {
            "id": {
                "type": "string",
                "description": "Entity id, for example: 'cmr397m4z000a2z2z5pufy3si'.",
            },
            "type": {
                "type": "string",
                "description": f"Entity type: {', '.join(CANONICAL_ENTITY_TYPES)}.",
            },
        },
        "required": ["id", "type"],
        "additionalProperties": False,
    },
}

get_entity_relations_desc = {
    "name": "get_entity_relations",
    "description": GET_ENTITY_RELATIONS_PROMPT,
    "input_schema": get_entity_by_id_desc["input_schema"],
}
