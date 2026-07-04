# scripts/demo_shared_graphql.py

import os
import sys
from pathlib import Path


REPO_ROOT = Path(__file__).resolve().parents[1]
AGENTS_ROOT = REPO_ROOT / "apps" / "agents"

sys.path.insert(0, str(AGENTS_ROOT))

from shared.graphql import (
    ALLOWED_EXPERIMENT_FILTER_TYPES,
    GraphQLClient,
    build_experiment_search_filters,
)

client = GraphQLClient(
    endpoint=os.getenv("GRAPHQL_ENDPOINT", "http://localhost:3067/api/graphql"),
    token=os.getenv("GRAPHQL_TOKEN"),
)


def main():
    print("Allowed filters:")
    print(sorted(ALLOWED_EXPERIMENT_FILTER_TYPES))

    filters = build_experiment_search_filters(
        filter_type="process",
        filter_value="Горячая прокатка",
        limit=5,
    )

    result = client.find_experiments(filters)

    print("\nTool payload:")
    print(result.to_tool_payload())


if __name__ == "__main__":
    main()
