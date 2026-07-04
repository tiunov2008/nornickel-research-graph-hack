from __future__ import annotations

from pathlib import Path

from shared.graphql import (
    ALLOWED_EXPERIMENT_FILTER_TYPES,
    GraphQLClient,
    build_experiment_search_filters,
)
from assistant_agent.app.config import config


PROMPT_PATH = Path(__file__).resolve().parents[2] / "prompts" / "experiment_search.md"
EXPERIMENT_SEARCH_PROMPT = PROMPT_PATH.read_text(encoding="utf-8").strip()

def find_experiments(
    filterType: str = "",
    filterValue: str = "",
    limit: int = 10,
):
    filters = build_experiment_search_filters(
        filter_type=filterType,
        filter_value=filterValue,
        limit=limit,
    )
    client = GraphQLClient(
        endpoint=config.graphql_endpoint,
        timeout_seconds=config.graphql_timeout_seconds,
    )
    payload = client.find_experiments(filters)

    return {
        "data": {
            "filters": {
                key: value
                for key, value in filters.to_graphql_variables().items()
                if value is not None
            },
            **payload.to_tool_payload(),
        },
    }


def experiment_search(filterType: str, filterValue: str):
    return find_experiments(filterType=filterType, filterValue=filterValue, limit=30)


experiment_search_desc = {
    "name": "experiment_search",
    "description": EXPERIMENT_SEARCH_PROMPT,
    "input_schema": {
        "type": "object",
        "properties": {
            "filterValue": {
                "type": "string",
                "description": "Filter value, for example: 'никель', 'Сплав A', 'R1', 'Горячая прокатка'.",
            },
            "filterType": {
                "type": "string",
                "enum": sorted(ALLOWED_EXPERIMENT_FILTER_TYPES),
                "description": "Filter type: q, material, materialId, process, processId, equipment, equipmentId, property, propertyId, publication, publicationId, expert, expertId, facility, facilityId, effectMin, effectMax, yearFrom, yearTo, confidenceMin",
            },
        },
        "required": ["filterValue", "filterType"],
        "additionalProperties": False,
    },
}
