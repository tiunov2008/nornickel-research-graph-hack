from __future__ import annotations

from shared.graphql import GraphQLClient, normalize_entity_type
from assistant_agent.app.config import config


def get_graphology_subgraph(type: str, id: str, depth: int = 1):
    entity_type = normalize_entity_type(type)
    client = GraphQLClient(
        endpoint=config.graphql_endpoint,
        timeout_seconds=config.graphql_timeout_seconds,
    )
    payload = client.get_graphology_subgraph(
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
