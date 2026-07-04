from __future__ import annotations

import os
from typing import Any

from apps.agents.shared.llm import LLMConfig, LLMMessage, OpenAILLMClient

from ..config import IngestAgentConfig, load_config
from ..errors import LLMInvalidOutputError
from .prompts import DOCUMENT_EXTRACTION_SYSTEM_PROMPT, build_document_extraction_prompt
from .schemas import ExtractedEntity, ExtractionResult
from .validators import validate_extraction_result


class DocumentExtractor:
    def __init__(
        self,
        config: IngestAgentConfig | None = None,
        llm_client: OpenAILLMClient | None = None,
    ) -> None:
        self.config = config
        self._llm_client = llm_client

    def extract(self, chunks: list[str]) -> list[ExtractedEntity]:
        result = self.extract_from_chunks(chunks)
        return result.entities

    def extract_from_chunk(
        self,
        chunk: str,
        *,
        chunk_index: int,
        total_chunks: int,
    ) -> ExtractionResult:
        if not chunk.strip():
            return _parse_extraction_result(
                {
                    "entities": [],
                    "mentions": [],
                    "relations": [],
                }
            )

        payload = self.llm_client.complete_json(
            [
                LLMMessage(
                    role="system",
                    content=DOCUMENT_EXTRACTION_SYSTEM_PROMPT,
                ),
                LLMMessage(
                    role="user",
                    content=build_document_extraction_prompt(
                        text=chunk,
                        chunk_index=chunk_index,
                        total_chunks=total_chunks,
                    ),
                ),
            ]
        )

        try:
            result = _parse_extraction_result(payload)
        except Exception as exc:
            raise LLMInvalidOutputError(
                "LLM returned invalid extraction schema"
            ) from exc

        validate_extraction_result(result)
        return result

    def extract_from_chunks(self, chunks: list[str]) -> ExtractionResult:
        results: list[ExtractionResult] = []
        total_chunks = len(chunks)
        for index, chunk in enumerate(chunks):
            result = self.extract_from_chunk(
                chunk,
                chunk_index=index + 1,
                total_chunks=total_chunks,
            )
            results.append(result)

        return merge_extraction_results(results)

    @property
    def llm_client(self) -> OpenAILLMClient:
        if self._llm_client is None:
            self._llm_client = _build_llm_client(self.config or load_config())

        return self._llm_client


def merge_extraction_results(results: list[ExtractionResult]) -> ExtractionResult:
    entities_by_key: dict[tuple[str, str], Any] = {}
    mentions: list[Any] = []
    relations: list[Any] = []

    for result in results:
        for entity in getattr(result, "entities", []):
            entity_type = str(getattr(entity, "type", "")).strip()
            entity_name = str(getattr(entity, "name", "")).strip()

            if not entity_type or not entity_name:
                continue

            key = (entity_type, entity_name.lower())
            entities_by_key[key] = entity

        mentions.extend(getattr(result, "mentions", []))
        relations.extend(getattr(result, "relations", []))

    return _parse_extraction_result(
        {
            "entities": list(entities_by_key.values()),
            "mentions": mentions,
            "relations": relations,
        }
    )


def _parse_extraction_result(payload: dict[str, Any]) -> ExtractionResult:
    if hasattr(ExtractionResult, "model_validate"):
        return ExtractionResult.model_validate(payload)

    return ExtractionResult.parse_obj(payload)


def _build_llm_client(config: IngestAgentConfig) -> OpenAILLMClient:
    if not config.api_key:
        raise LLMInvalidOutputError("OPENAI_API_KEY is required for extraction")

    return OpenAILLMClient(
        LLMConfig(
            api_key=config.api_key,
            base_url=config.base_url,
            project=os.getenv("YANDEX_FOLDER_ID") or config.folder_id,
            model=config.llm_model,
        )
    )
