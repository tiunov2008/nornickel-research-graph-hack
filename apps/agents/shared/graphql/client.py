from __future__ import annotations

from typing import Any

import requests

from .errors import GraphQLClientError
from .queries import (
    FIND_EXPERIMENTS_QUERY,
    GET_ENTITY_GRAPH_QUERY,
    GET_GRAPHOLOGY_SUBGRAPH_QUERY,
    SAVE_DOCUMENT_EXTRACTION_DRAFT_MUTATION,
    SEARCH_ENTITIES_QUERY,
    UPLOAD_FILE_MUTATION,
)
from .types import (
    EntityMatch,
    EntityGraphPayload,
    ExperimentSearchFilters,
    FindExperimentsResult,
    GraphologyPayload,
    SaveDocumentExtractionDraftResult,
    UploadFileResult,
    to_graphql_entity_type,
)


class GraphQLClient:
    """Shared GraphQL client used by Python agents."""

    def __init__(
        self,
        endpoint: str,
        *,
        token: str | None = None,
        timeout_seconds: float = 30.0,
    ) -> None:
        self.endpoint = endpoint.rstrip("/")
        self.token = token
        self.timeout_seconds = timeout_seconds

    def execute(
        self,
        query: str,
        variables: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        headers = {"Content-Type": "application/json"}

        if self.token:
            headers["Authorization"] = f"Bearer {self.token}"

        try:
            response = requests.post(
                self.endpoint,
                json={"query": query, "variables": variables or {}},
                headers=headers,
                timeout=self.timeout_seconds,
            )
            response.raise_for_status()
        except requests.RequestException as exc:
            raise GraphQLClientError(f"GraphQL request failed: {exc}") from exc

        try:
            payload = response.json()
        except ValueError as exc:
            raise GraphQLClientError("GraphQL response is not valid JSON") from exc

        if payload.get("errors"):
            raise GraphQLClientError(str(payload["errors"]))

        data = payload.get("data")
        if not isinstance(data, dict):
            raise GraphQLClientError("GraphQL response does not contain data")

        return data

    def search_entities(
        self,
        query: str,
        types: list[str] | None = None,
        limit: int = 5,
    ) -> list[EntityMatch]:
        data = self.execute(
            SEARCH_ENTITIES_QUERY,
            {
                "query": query,
                "types": [
                    to_graphql_entity_type(entity_type)
                    for entity_type in types
                ] if types else None,
                "limit": limit,
            },
        )

        return [
            EntityMatch.from_graphql(item)
            for item in data.get("searchEntities", [])
        ]

    def find_experiments(
        self,
        filters: ExperimentSearchFilters,
    ) -> FindExperimentsResult:
        data = self.execute(
            FIND_EXPERIMENTS_QUERY,
            filters.to_graphql_variables(),
        )
        return FindExperimentsResult.from_graphql(data.get("findExperiments"))

    def get_entity_graph(
        self,
        entity_type: str,
        entity_id: str,
        depth: int = 1,
    ) -> EntityGraphPayload:
        data = self.execute(
            GET_ENTITY_GRAPH_QUERY,
            {
                "type": to_graphql_entity_type(entity_type),
                "id": entity_id,
                "depth": depth,
            },
        )
        return EntityGraphPayload.from_graphql(data.get("getEntityGraph"))

    def get_graphology_subgraph(
        self,
        entity_type: str,
        entity_id: str,
        depth: int = 1,
    ) -> GraphologyPayload:
        data = self.execute(
            GET_GRAPHOLOGY_SUBGRAPH_QUERY,
            {
                "type": to_graphql_entity_type(entity_type),
                "id": entity_id,
                "depth": depth,
            },
        )
        return GraphologyPayload.from_graphql(data.get("getGraphologySubgraph"))

    def upload_file(
        self,
        *,
        file_name: str,
        mime_type: str,
        base64_content: str,
        uploaded_file_id: str | None = None,
        size_bytes: int | None = None,
        checksum: str | None = None,
    ) -> UploadFileResult:
        """Upload file bytes via the shared `uploadFile` GraphQL mutation.

        The backend persists the bytes through `FileStorage` (local-fs in dev,
        S3-compatible in prod) and returns the opaque handle that
        `save_document_extraction_draft` later attaches to an
        `ExtractionDraft`.
        """
        data = self.execute(
            UPLOAD_FILE_MUTATION,
            {
                "input": {
                    "fileName": file_name,
                    "mimeType": mime_type,
                    "base64Content": base64_content,
                    "uploadedFileId": uploaded_file_id,
                    "sizeBytes": size_bytes,
                    "checksum": checksum,
                },
            },
        )
        return UploadFileResult.from_graphql(data["uploadFile"])

    def save_document_extraction_draft(
        self,
        payload: dict[str, Any],
    ) -> SaveDocumentExtractionDraftResult:
        """Persist an extraction draft through the shared mutation."""
        data = self.execute(
            SAVE_DOCUMENT_EXTRACTION_DRAFT_MUTATION,
            {"input": payload},
        )
        return SaveDocumentExtractionDraftResult.from_graphql(
            data.get("saveDocumentExtractionDraft"),
        )
