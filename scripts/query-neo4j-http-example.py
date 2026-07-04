"""Minimal Python examples for querying the migrated graph through GraphQL.

This is the preferred access pattern for app clients and the Python agent:
do not connect directly to Neo4j; call the web app GraphQL API boundary.

Run the web app first:

    $env:NEO4J_URI="bolt://localhost:7687"
    $env:NEO4J_USER="neo4j"
    $env:NEO4J_PASSWORD="nornickel"
    pnpm --filter web start

Then run this script from the repository root:

    python scripts/query-neo4j-http-example.py

Default endpoint:

    GRAPHQL_ENDPOINT=http://127.0.0.1:3067/api/graphql
"""

from __future__ import annotations

import json
import os
import sys
from typing import Any

from gql import Client, gql
from gql.transport.httpx import HTTPXTransport
from pydantic import BaseModel, ConfigDict, Field


GRAPHQL_ENDPOINT = os.getenv(
    "GRAPHQL_ENDPOINT",
    "http://127.0.0.1:3067/api/graphql",
)

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")


class GraphNode(BaseModel):
    """Base model for Neo4j GraphQL node payloads.

    `extra="ignore"` lets the script keep working when the schema grows and
    GraphQL returns additional fields requested by future examples.
    """

    model_config = ConfigDict(extra="ignore")


class Material(GraphNode):
    id: str
    name: str
    description: str | None = None


class Facility(GraphNode):
    id: str
    name: str
    facility_type: str | None = Field(default=None, alias="facilityType")
    description: str | None = None


class RelationshipEvidence(GraphNode):
    id: str | None = None
    source_locator: str | None = Field(default=None, alias="sourceLocator")


class MaterialEdge(GraphNode):
    node: Material
    properties: RelationshipEvidence | None = None


class MaterialConnection(GraphNode):
    edges: list[MaterialEdge]


class Experiment(GraphNode):
    id: str
    label: str | None = None
    materials_connection: MaterialConnection = Field(alias="materialsConnection")


def create_client() -> Client:
    """Create a GraphQL client for the local web API."""

    transport = HTTPXTransport(url=GRAPHQL_ENDPOINT, timeout=15, trust_env=False)
    return Client(transport=transport, fetch_schema_from_transport=False)


def run_graphql(
    session: Any,
    query: str,
    variables: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Run a GraphQL operation against the web app API.

    Always pass user-controlled values through `variables`.
    Do not interpolate user input into GraphQL query strings.
    """

    return session.execute(gql(query), variable_values=variables or {})


def print_json(title: str, value: Any) -> None:
    """Pretty-print GraphQL results in UTF-8 friendly JSON."""

    print(f"\n## {title}")
    print(json.dumps(value, ensure_ascii=False, indent=2))


def main() -> None:
    with create_client() as session:
        # 1. Check that the GraphQL endpoint is alive.
        print_json(
            "GraphQL health",
            run_graphql(
                session,
                """
                query Health {
                  __typename
                }
                """,
            ),
        )

        # 2. Read migrated materials from Neo4j through GraphQL.
        # Sorting is intentionally done in Python here: current Neo4j GraphQL
        # runtime accepts the query without `sort`, while sort input fails in
        # this project version during execution.
        materials_payload = run_graphql(
            session,
            """
            query Materials {
              materials {
                id
                name
                description
              }
            }
            """,
        )["materials"]
        materials = sorted(
            [Material.model_validate(item) for item in materials_payload],
            key=lambda item: item.name,
        )[:5]
        print_json("Materials", [item.model_dump(by_alias=True) for item in materials])

        # 3. Traverse Experiment -> Material and read relationship properties.
        experiments_payload = run_graphql(
            session,
            """
            query ExperimentsWithMaterials {
              experiments {
                id
                label
                materialsConnection {
                  edges {
                    node {
                      id
                      name
                    }
                    properties {
                      id
                      sourceLocator
                    }
                  }
                }
              }
            }
            """,
        )["experiments"]
        experiments = sorted(
            [Experiment.model_validate(item) for item in experiments_payload],
            key=lambda item: item.label or "",
        )[:5]
        print_json(
            "Experiments with materials",
            [item.model_dump(by_alias=True) for item in experiments],
        )

        # 4. Legacy Lab is represented as Facility in the new graph.
        # Because both Experiment -> Process and Experiment -> Facility use the
        # same relationship type, the field name is `processes` in the
        # executable schema only for Process. Facility can still be queried
        # directly.
        facilities_payload = run_graphql(
            session,
            """
            query Facilities {
              facilities {
                id
                name
                facilityType
                description
              }
            }
            """,
        )["facilities"]
        facilities = sorted(
            [Facility.model_validate(item) for item in facilities_payload],
            key=lambda item: item.name,
        )[:5]
        print_json(
            "Facilities migrated from legacy Lab",
            [item.model_dump(by_alias=True) for item in facilities],
        )

        # 5. Parameterized lookup example.
        search_payload = run_graphql(
            session,
            """
            query SearchMaterials($query: String!) {
              materials(where: { name: { contains: $query } }) {
                id
                name
                description
              }
            }
            """,
            {"query": "Ni"},
        )["materials"]
        search_results = sorted(
            [Material.model_validate(item) for item in search_payload],
            key=lambda item: item.name,
        )
        print_json(
            "Search materials by text",
            [item.model_dump(by_alias=True) for item in search_results],
        )


if __name__ == "__main__":
    main()
