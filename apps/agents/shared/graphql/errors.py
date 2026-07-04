from __future__ import annotations

from typing import Any


class GraphQLClientError(RuntimeError):
    code = "GRAPHQL_CLIENT_ERROR"


class GraphQLRequestError(GraphQLClientError):
    code = "GRAPHQL_REQUEST_ERROR"


class GraphQLHTTPError(GraphQLClientError):
    code = "GRAPHQL_HTTP_ERROR"

    def __init__(self, status_code: int, message: str) -> None:
        self.status_code = status_code
        super().__init__(message)


class GraphQLInvalidResponseError(GraphQLClientError):
    code = "GRAPHQL_INVALID_RESPONSE"


class GraphQLOperationError(GraphQLClientError):
    code = "GRAPHQL_OPERATION_ERROR"

    def __init__(self, errors: list[dict[str, Any]]) -> None:
        self.errors = errors
        super().__init__(str(errors))