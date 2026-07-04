from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from graphql_client import GraphQLClient, GraphQLClientError


ROOT_DIR = Path(__file__).resolve().parent
UPLOADS_DIR = ROOT_DIR / "uploads"

FILE_NAME = "example.pdf"
SEARCH_QUERY = "Ni"
SEARCH_TYPES = ["MATERIAL", "EXPERIMENT", "PROCESS", "PROPERTY", "FACILITY"]
SEARCH_LIMIT = 5
SAVE_DRAFT = False


def get_upload_path(file_name: str) -> Path:
    """Return a local upload path from the repository-level uploads folder."""

    path = (UPLOADS_DIR / file_name).resolve()

    if UPLOADS_DIR.resolve() not in path.parents:
        raise ValueError("Invalid upload path")

    if not path.is_file():
        raise FileNotFoundError(f"Upload file not found: {path}")

    return path


def build_demo_draft_payload(
    file_name: str,
    file_path: Path,
    search_query: str,
    matches: list[dict[str, Any]],
) -> dict[str, Any]:
    """Build the shape that will later be sent to SaveDocumentExtractionDraft."""

    return {
        "ingestionId": "local-demo-ingestion",
        "uploadedFileId": file_name,
        "mode": "DRAFT",
        "document": {
            "fileName": file_name,
            "localPath": str(file_path),
            "sizeBytes": file_path.stat().st_size,
        },
        "entities": [
            {
                "clientId": "entity-1",
                "existingEntityId": matches[0]["id"] if matches else None,
                "type": matches[0]["type"] if matches else "MATERIAL",
                "label": search_query,
                "confidence": matches[0]["score"] if matches else 0.0,
                "evidence": {
                    "page": None,
                    "sectionTitle": "local demo",
                    "chunkIndex": 0,
                    "quote": search_query,
                    "locator": f"local:{file_name}:chunk:0",
                },
            }
        ],
        "relations": [],
        "warnings": [],
    }


def main() -> None:
    file_path = get_upload_path(FILE_NAME)
    client = GraphQLClient()

    matches = client.search_entities(
        query=SEARCH_QUERY,
        types=SEARCH_TYPES,
        limit=SEARCH_LIMIT,
    )
    matches_payload = [item.model_dump() for item in matches]
    draft_payload = build_demo_draft_payload(
        file_name=FILE_NAME,
        file_path=file_path,
        search_query=SEARCH_QUERY,
        matches=matches_payload,
    )

    print("\n## Local file")
    print(json.dumps(draft_payload["document"], ensure_ascii=False, indent=2))

    print("\n## Dedup matches")
    print(json.dumps(matches_payload, ensure_ascii=False, indent=2))

    print("\n## Draft payload preview")
    print(json.dumps(draft_payload, ensure_ascii=False, indent=2))

    if SAVE_DRAFT:
        try:
            result = client.save_document_extraction_draft(draft_payload)
        except GraphQLClientError as exc:
            print("\n## Save failed")
            print(str(exc))
            return

        print("\n## Save result")
        print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
