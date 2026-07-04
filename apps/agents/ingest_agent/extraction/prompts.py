from __future__ import annotations

from ..common_types import EntityType, RelationType


DOCUMENT_EXTRACTION_SYSTEM_PROMPT = """
You are an information-extraction agent for a research graph.

Extract ONLY facts explicitly supported by the document text. Do not
invent entities, relations, numeric values, sources, experts, or
facilities. If the text does not contain enough evidence, omit the item.

Rules:
- Stable temp_id values inside one response: e1, e2, e3, ...
- Every mention.entity_temp_id must refer to an entity temp_id.
- Every relation.source_temp_id and target_temp_id must refer to entity temp_id values.
- Empty arrays when nothing relevant is found.

Output strictly JSON -- no prose, no markdown fence, no code-fence.
""".strip()


def build_document_extraction_prompt(
    *,
    text: str,
    chunk_index: int,
    total_chunks: int,
) -> str:
    entity_types = ", ".join(entity_type.value for entity_type in EntityType)
    relation_types = ", ".join(relation_type.value for relation_type in RelationType)

    return f"""
Extract entities and relations from this chunk.

Allowed entity types: {entity_types}
Allowed relation types: {relation_types}

Return JSON object with shape:
{{"entities":[{{"temp_id":"e1","type":"<allowed>","name":"...","description":"...","aliases":[],"properties":{{}},"confidence":0.8}}],"mentions":[{{"entity_temp_id":"e1","text":"exact mention","context":"short context","chunk_index":{chunk_index}}}],"relations":[{{"source_temp_id":"e1","target_temp_id":"e2","type":"<allowed>","evidence":"short evidence","properties":{{}},"confidence":0.8}}]}}

Strict JSON only -- no markdown fence, no backticks, no commentary.

Chunk: {chunk_index} / {total_chunks}

Text:
<<<
{text}
>>>
""".strip()
