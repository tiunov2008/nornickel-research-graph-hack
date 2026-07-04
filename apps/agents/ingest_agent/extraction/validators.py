from apps.agents.ingest_agent.errors import LLMInvalidOutputError
from apps.agents.ingest_agent.extraction.schemas import ExtractionResult


def validate_extraction_result(data: object) -> ExtractionResult:
    try:
        return ExtractionResult.model_validate(data)

    except Exception as error:
        raise LLMInvalidOutputError(
            "LLM response does not match extraction schema"
        ) from error