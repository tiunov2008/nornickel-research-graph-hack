from __future__ import annotations

import os
from pathlib import Path
from typing import Any

from gql import Client, gql
from gql.transport.exceptions import TransportError, TransportQueryError, TransportServerError
from gql.transport.httpx import HTTPXTransport
from pydantic import BaseModel, ConfigDict


UPLOADS_DIR = Path(__file__).resolve().parents[1] / "uploads"


class GraphQLClientError(RuntimeError):
    pass


class EntitySearchResult(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str
    type: str
    label: str
    description: str | None = None
    score: float | None = None


class GraphQLClient:
    def __init__(self) -> None:
        self.endpoint = os.getenv(
            "GRAPHQL_ENDPOINT",
            "http://45.155.102.84:3067/api/graphql",
        )

    def execute(self, query: str, variables: dict[str, Any] | None = None) -> dict[str, Any]:
        transport = HTTPXTransport(
            url=self.endpoint,
            timeout=30,
            trust_env=False,
        )

        try:
            with Client(transport=transport, fetch_schema_from_transport=False) as session:
                return session.execute(gql(query), variable_values=variables or {})
        except TransportQueryError as exc:
            raise GraphQLClientError(f"GraphQL validation error: {exc}") from exc
        except TransportServerError as exc:
            raise GraphQLClientError(f"GraphQL server error: {exc}") from exc
        except TransportError as exc:
            raise GraphQLClientError(f"GraphQL transport error: {exc}") from exc

    def search_entities(
        self,
        query: str,
        types: list[str] | None = None,
        limit: int = 10,
    ) -> list[EntitySearchResult]:
        data = self.execute(
            """
            query SearchEntitiesForIngestion(
              $query: String!
              $types: [String!]
              $limit: Int
            ) {
              searchEntities(query: $query, types: $types, limit: $limit) {
                id
                type
                label
                description
                score
              }
            }
            """,
            {
                "query": query,
                "types": types,
                "limit": limit,
            },
        )

        return [
            EntitySearchResult.model_validate(item)
            for item in data["searchEntities"]
        ]

    def save_document_extraction_draft(
        self,
        draft_input: dict[str, Any],
    ) -> dict[str, Any]:
        data = self.execute(
            """
            mutation SaveDocumentExtractionDraft($input: SaveDocumentExtractionDraftInput!) {
              saveDocumentExtractionDraft(input: $input) {
                ingestionId
                uploadedFileId
                status
                summary
                extractedEntityCount
                extractedRelationCount
                matchedEntityCount
                newEntityCandidateCount
                warningCount
                preview
              }
            }
            """,
            {"input": draft_input},
        )

        return data["saveDocumentExtractionDraft"]


def get_local_upload_path(file_name: str) -> Path:
    path = (UPLOADS_DIR / file_name).resolve()

    if not path.is_file():
        raise FileNotFoundError(f"Upload file not found: {path}")

    if UPLOADS_DIR.resolve() not in path.parents:
        raise ValueError("Invalid upload path")

    return path