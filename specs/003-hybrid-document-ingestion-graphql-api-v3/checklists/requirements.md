# Requirements checklist: hybrid document ingestion v3

Документ — содержательная перепроверка качества спеки. Каждый пункт ссылается на раздел `tz.md` или `contracts/extraction-preview.md`.

---

## Цели и scope

- [x] Цель сформулирована в одну строку: «одиночный Python pipeline PDF/DOCX → draft через shared GraphQL» — `spec.md` → Summary / `tz.md` §1.
- [x] Зафиксированы границы (Python отвечает за pipeline; backend отвечает за persistence и GraphQL operations) — `tz.md` §3.
- [x] Persistence и сессии ingestion помечены как deferred — `tz.md` §3.2, §13 Bucket D.

## Совместимость с новой архитектурой

- [x] Backend = Next.js → GraphQL Yoga → @neo4j/graphql → Neo4j — `tz.md` §1.
- [x] PostgreSQL не используется — `tz.md` §1, §15.
- [x] Python ingestion остаётся отдельным сервисом — `tz.md` §1, §3.3.
- [x] Никаких neo4j / Cypher / credentials внутри Python — `tz.md` §3.3, §14.

## Используемые GraphQL operations

- [x] Только существующие в `graphql_client.py`: `searchEntities` и `saveDocumentExtractionDraft` — `tz.md` §4.
- [x] Контракты операций повторены в ТЗ чтобы зафиксировать ожидания — `tz.md` §4.1–4.3.
- [x] Future-only operations (`startDocumentIngestion` и др.) помечены как deferred — `tz.md` §4.4, §15.

## pipeline и контракты extraction

- [x] Шаги pipeline перечислены явно — `tz.md` §5.
- [x] Numeric extractor требует raw quote — `tz.md` §5, §8.
- [x] LLM используется только для structured JSON extraction — `tz.md` §10.
- [x] Один retry при невалидном JSON — `tz.md` §10.
- [x] Dedup жёсткий (Python проставляет existingEntityId по топ-1 score) — `tz.md` §4.1.

## Validation и warnings

- [x] Pydantic-валидация ПЕРЕД любым GraphQL call — `tz.md` §8.
- [x] Связи проверяются на clientId / existingEntityId ссылки — `tz.md` §8.
- [x] Confidence ∈ [0, 1] — `tz.md` §8.
- [x] Numeric values обязаны иметь raw quote в evidence — `tz.md` §8.
- [x] Warning codes включают LOW_TEXT_PAGE, TABLE_PARSE_WARNING, AMBIGUOUS_UNIT — `tz.md` §11.

## Ошибки

- [x] Стабильные internal error codes: FILE_NOT_FOUND, UNSUPPORTED_DOCUMENT_TYPE, VALIDATION_FAILED, DRAFT_SAVE_FAILED, INTERNAL_ERROR, LLM_UNAVAILABLE, EXTRACTION_FAILED — `tz.md` §11.
- [x] retry только network + 5xx — `tz.md` §11.
- [x] Stack trace не возвращается; tokens не пишутся в логи — `tz.md` §11.

## Acceptance criteria v3

- [x] Acceptance criteria полностью проверяются тестами — `tz.md` §14.
- [x] Static-check gates (отсутствие neo4j/Cypher/credentials) — `tz.md` §14.
- [x] Все FR перечислены явно в `spec.md` §Requirements — `spec.md`.

## Что НЕ входит в v3

- [x] S3 / UploadedFile / GraphChange / ExtractionDraft — `tz.md` §15.
- [x] ingestion sessions persistence — `tz.md` §15.
- [x] commitDocumentExtractionDraft — `tz.md` §15.
- [x] UI / graph visualization — `tz.md` §15.
- [x] Multi-user moderation / auth — `tz.md` §15.

## Открытые вопросы — REZ после инспекции кода

После просмотра репозитория все 4 открытых вопроса имеют ответ и зафиксированы в спецификации. Ниже — итоговое состояние вопросов.

| # | Вопрос | Решение v3 | Где зафиксировано | Статус |
|---:|---|---|---|---|
| 1 | Являются ли `ingestionId` / `uploadedFileId` нестрогими opaque-строками в v3? | Да — opaque strings. В v3 передаём читабельные строки (`local:<sha256>` для uploadedFileId, `local-demo-ingestion` / uuid4 для ingestionId). Backend в v3 их не интерпретирует как существующие узлы — это **opaque**. | `tz.md` §4.4, `contracts/extraction-preview.md` §6 | ✅ closed |
| 2 | Какой LLM-провайдер? | Уже определён в `apps/agents/ingest_agent/config.py`: `claude-opus-4-8` (default) через Anthropic SDK, OPENAI-compatible endpoint. Используем тот же, что существующий `apps/agents/agent/agent.py`. | `tz.md` §10, `contracts/extraction-preview.md` §8, `spec.md` FR-005 | ✅ closed |
| 3 | Что backend пишет при `saveDocumentExtractionDraft`? | Backend ещё не имеет этой mutation — её нет ни в `custom-queries.graphql`, ни как resolver; `shared/graphql/client.py` raise'ит `"not implemented in Bucket 1"`. Поэтому v3 ingestion поддерживает **dry-run режим с graceful degradation**: формирует payload, печатает, и при `not implemented` добавляет warning `DRAFT_SAVE_NOT_IMPLEMENTED` к результату, статус становится `draft_unavailable_backend_not_ready`. | `tz.md` §5, §11, §13, `spec.md` FR-009, SC-008 | ✅ closed |
| 4 | Scoring-порог для dedup? | `DEDUP_MATCH_THRESHOLD = 0.7` (default, env-configurable). Если `score[0] >= threshold` → проставляем `existingEntityId`. Если ещё и `score[1] >= threshold - 0.1` — пишем `DUPLICATE_CANDIDATES` warning. Иначе entity остаётся кандидатом на создание. | `tz.md` §5, §11, `contracts/extraction-preview.md` §9, `spec.md` FR-008, SC-009 | ✅ closed |

### Дополнительно подтверждено кодом

- `UploadedFile` **уже** находится в backend schema (`apps/web/src/graphql/schema/service.graphql:12`) как `@node` с полями `fileName, mimeType, sizeBytes, s3Bucket, s3ObjectKey, checksum, uploadedAt`. v3 **не использует** UploadedFile активно, но этот узел **уже существует в БД-схеме**. `tz.md` §1 уточнено: schema описана, но активное использование `s3Bucket / s3ObjectKey` отложено.
- `EvidenceProperties` уже описан в `service.graphql:1-10` — shared schema для `sourceText/sourcePage/sourceLocator/confidence` уже на backend для ingestion-сценария.
- В `shared/graphql/types.py` уже зафиксирована модель `SaveDocumentExtractionDraftResult { source_id, created_entity_ids, reused_entity_ids, created_relation_ids, new_node_ids, new_relation_ids }` — это **commit-стиль** ответа (а не preview).
- Общий `apps/agents/shared/graphql/client.py` использует **sync `requests`**, не `httpx`. v3 должен использовать именно этот клиент (без дублирования).
- Активная разработка уже идёт в `apps/agents/ingest_agent/`: `main.py` (Flask на 8000), `config.py`, `common_types.py`, `graphql_client.py`, `use_graphql_client_example.py`. Ингест-сервис **уже существует как Flask-blueprint**, расширяем именно его.

### Остаются открытыми (вне этой спецификации)

- [ ] Перенос ingest-сервиса в Docker Compose. Сейчас `docker-compose.yml` поднимает только `agent`, не `ingest_agent`. Это блокирует полноценную локальную прогонку.
- [ ] Реализация `saveDocumentExtractionDraft` mutation в backend (`apps/web/src/graphql/schema/custom-queries.graphql` + resolver в `apps/web/src/graphql/resolvers/`).
- [ ] Точный диапазон `score` (cosine similarity? hybrid score?) от backend `searchEntities`. Это влияет на калибровку `DEDUP_MATCH_THRESHOLD`.

