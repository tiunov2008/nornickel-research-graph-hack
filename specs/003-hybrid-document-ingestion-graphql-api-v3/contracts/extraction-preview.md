# Contract: extraction preview / draft payload (v3)

Этот контракт повторяет фактический контракт, реализованный в `graphql_client.py`. Цель документа — зафиксировать, как именно Python ingestion строит input для `saveDocumentExtractionDraft` и какие поля ожидает в preview-ответе.

---

## 1. Pipeline → SaveDocumentExtractionDraftInput

```text
ExtractionResult (Python, internal)
  │
  ├─ document       → ExtractedDocumentInput
  ├─ entities[]     → ExtractedEntityInput[]
  ├─ relations[]    → ExtractedRelationInput[]
  └─ warnings[]     → ExtractionWarningInput[]
        ↓
SaveDocumentExtractionDraftInput {
  ingestionId: ID!                 # UUID, сгенерированный на стороне Python
  uploadedFileId: ID!              # UUID, сгенерированный на стороне Python
  document: ExtractedDocumentInput!
  entities: [ExtractedEntityInput!]!
  relations: [ExtractedRelationInput!]!
  warnings: [ExtractionWarningInput!]
}
```

---

## 2. ExtractedEntityInput

| Field | Required | Notes |
|---|---|---|
| `clientId` | yes | uuid4, генерируется в Python при формировании payload |
| `existingEntityId` | no | id из `searchEntities` match, только при sufficiently high score |
| `type` | yes | одно из `Material\|Process\|Equipment\|Property\|Experiment\|Publication\|Expert\|Facility` |
| `label` | yes | непустая строка |
| `aliases` | no | массив строк |
| `description` | no | строка |
| `confidence` | yes | float ∈ [0, 1] |
| `evidence` | yes | EvidenceInput; для числовых параметров — обязательно с `quote` |
| `attributes` | no | JSON-object; дополнительные извлечённые данные |

---

## 3. ExtractedRelationInput

| Field | Required | Notes |
|---|---|---|
| `clientId` | yes | uuid4 |
| `type` | yes | одно из `uses_material\|operates_at_condition\|produces_output\|described_in\|validated_by\|contradicts` |
| `fromClientId` | conditional | если одна сторона — локальный кандидат |
| `toClientId` | conditional | если одна сторона — локальный кандидат |
| `fromEntityId` | conditional | если одна сторона — существующая сущность |
| `toEntityId` | conditional | если одна сторона — существующая сущность |
| `confidence` | yes | float ∈ [0, 1] |
| `evidence` | yes | EvidenceInput |
| `attributes` | no | JSON |

Каждая relation должна иметь **ровно одну** пару `fromX/toX` (либо оба `clientId`, либо оба `entityId`). Смешивание запрещено — это CRITICAL validation failure.

---

## 4. EvidenceInput

| Field | Required | Notes |
|---|---|---|
| `page` | yes for PDF | номер страницы |
| `sectionTitle` | yes for DOCX | heading / tables |
| `chunkIndex` | yes | индекс chunk в пределах документа |
| `quote` | yes | raw quote из источника; обязателен для числовых параметров |
| `locator` | no | дополнительный локатор (например, «Тaблица 2», «Section 3.1») |

---

## 5. ExtractionWarningInput

| Field | Required | Notes |
|---|---|---|
| `code` | yes | e.g. `LOW_TEXT_PAGE`, `TABLE_PARSE_WARNING`, `AMBIGUOUS_UNIT`, `RELATION_REFERENCES_UNKNOWN_ID`, `MISSING_EVIDENCE`, `EXTRACTION_FAILED` |
| `message` | yes | безопасное сообщение без stack trace |
| `severity` | yes | `INFO` / `WARNING` / `CRITICAL` |
| `page` | no | привязка к странице PDF |
| `chunkIndex` | no | привязка к chunk |

---

## 6. Backend response → ExtractionResult

`saveDocumentExtractionDraft` возвращает подмножество preview, которое ingestion повторно использует в finальном `ExtractionResult`:

```json
{
  "status": "draft_saved",
  "ingestionId": "ing_local_<uuid>",
  "uploadedFileId": "file_local_<uuid>",
  "summary": "...",
  "extractedEntityCount": 14,
  "extractedRelationCount": 22,
  "matchedEntityCount": 5,
  "newEntityCandidateCount": 9,
  "warnings": [
    { "code": "...", "message": "...", "severity": "...", "page": 7 }
  ],
  "preview": {
    "entities": [...],
    "relations": [...],
    "warnings": [...]
  }
}
```

Ingestion merge'ит backend-reported counts с локально посчитанными. При несовпадении — добавляет warning `COUNT_MISMATCH` (severity WARNING) и использует backend-reported числа как authoritative.

---

## 7. Что НЕ входит в контракт v3

```text
ingestionId persistence — в v3 это opaque string, backend не интерпретирует;
uploadedFileId persistence — в v3 это opaque string, backend не интерпретирует;
session lifecycle / startDocumentIngestion / failDocumentIngestion;
S3 / downloadUrl в saveDocumentExtractionDraft (поля s3Bucket/s3ObjectKey/checksum не заполняются в v3);
активное использование UploadedFile node (он описан в backend, но Python ingestion v3 не создаёт узлов).
```

---

## 8. LLM-провайдер

Зафиксировано в `apps/agents/ingest_agent/config.py` и `apps/agents/agent/`:

```text
LLM_MODEL = claude-opus-4-8  # default
OPENAI_API_KEY        # переменная через env
OPENAI_BASE_URL       # опционально; используется для OpenAI-compatible Anthropic-endpoint
ANTHROPIC_API_KEY     # альтернативный путь из основного agent
```

LLM используется **только** для structured JSON extraction из chunks. LLM-вызовы:
- получают только chunk text + EntityType list + RelationType list + JSON schema;
- не получают GraphQL endpoint, token или любые backend credentials;
- делают один retry при JSON validation error;
- на повторный сбой → `EXTRACTION_FAILED` error code.

---

## 9. Dedup scoring

```text
DEDUP_MATCH_THRESHOLD = 0.7 (default, env-configurable);
если score[0] ≥ threshold → existingEntityId = matches[0].id;
если score[0] ≥ threshold и score[1] ≥ threshold - 0.1:
  → severity=WARNING: code=DUPLICATE_CANDIDATES, message="<label> matches <count> entities, top score=<score>";
если score[0] < threshold или результатов нет:
  → existingEntityId = null, entity = new candidate;
если score отсутствует (None) → existingEntityId = null;
порог конфигурируется через DEDUP_MATCH_THRESHOLD env без релиза Python-кода.
```
