# План доработки IngestAgent (spec 003)

Дата: 2026-07-03
Scope: довести `apps/agents/ingest_agent/` до состояния, способного пройти
каждый SC-001..SC-099 из `spec.md` против реальных fixtures.

Этот план дополняет `tz.md` и `spec.md`. Не заменяет существующие артефакты.
Изменения кода организованы в **блоки B0..B9** (по образцу spec 002).

---

## Аудит текущего состояния (что уже работает)

| Bucket | Реализация | Состояние |
|---|---|---|
| B0  | Цели и stack зафиксированы в spec.md/tz.md | ✅ |
| B1  | shared GraphQL client уже существует | ✅ |
| B2  | page-aware PDF loader, section-aware DOCX loader | ✅ частично |
| B3  | chunker эмитит page/section_title/chunk_index | ✅ |
| B4  | LLM extractor (openai SDK) с retry на invalid JSON | ⚠️ retry без логирования |
| B5  | pydantic-валидация в draft_validator | ✅ |
| B6  | dedup через searchEntities + threshold | ✅ |
| B7  | draft_builder + dry-run degradation | ✅ |
| B8  | Flask blueprint + Dockerfile + docker-compose service | ✅ |
| B9  | README + .env.example для ingest_agent | ✅ |

## Что отсутствует или сломано (найдено при ревью)

Каждой строке соответствует пункт плана ниже.

1. **`ingest_agent/graphql_client.py` дублирует HTTP-транспорт shared client-а** и содержит
   хардкод `http://45.155.102.84:3067/api/graphql`.
   → нарушает **FR-015 (lang §15)** + NFR-002 (no stale secrets).
2. **`extraction/schemas.py`** использует `name/source_temp_id/properties`,
   что требует костыля `_convert_entities/_convert_relations` в orchestrator.
3. **`api/routes.py`** дважды оборачивает ошибки: orchestrator возвращает
   error-dict, а routes ловит `IngestAgentError` и снова превращает в
   `code/message` (400 BAD_REQUEST) — двойная упаковка.
4. **`mode="auto"`** vs truthy check `mode == "dry_run"` — поведение
   задокументировано, но в README осталось `auto|full|dry_run`. Документировать
   или удалить "auto".
5. **`DraftSaveFailedError(str(error))`** может утечь детали в сообщение;
   надо гарантировать, что передаётся error.code, а не raw text.
6. **`save_draft` принимает `callable`** — Python не имеет типа `callable`,
   нужен `Callable[..., object]` из `typing`.
7. **Numeric extraction** отсутствует (FR-004, SC-002 для числовых параметров).
8. **Тесты фикстур** отсутствуют (`tests/fixtures/sample_article.pdf`,
   `sample_report.docx`). Из-за этого SC-001 (round-trip через pydantic) не
   воспроизводим.
9. **`use_graphql_client_example.py`** — мёртвый код.
10. **`extraction/schemas.py` использует `ExtractedEntity(name=...)`**, но
    при импорте валuator валидирует `data → ExtractionResult` через
    `model_validate(data)`, в котором `temp_id/aliases` опциональны. LLM
    может опустить `temp_id` (`e1, e2, ...`); это надо форсировать.
11. **Статические test-gates (SC-006/7)** отсутствуют: grep для
    `import neo4j|cypher|DATABASE_URL|NEO4J_` в `ingest_agent/`.
12. **Retry policy** только прокомментирована в spec, но в
    `shared/graphql/client.py` нет различия network vs 4xx (он перебрасывает
    всё через одну `GraphQLClientError`). Нужно либо ужесточить типизацию,
    либо оставить комментарий, что FR-014 покрывается через
    `requests.RequestException` обёртку.
13. **`dry_run=True` в routes** теряется при двойной конвертации: query param
    `mode=dry_run` обрабатывается, но `mode=full` даёт то же что `mode=auto`.
    Перевести на enum.
14. **chunkIndex/quote для Property-типа** не покрыты.
15. **Тесты LLM extractor (FR-005 retry)** отсутствуют.
16. **Empty-chunks / empty-document** путь ведёт в `ExtractionFailedError`,
    но в спецификации это должно быть отдельным кодом или warning-ом.
17. **Hardcoded ID/endpoint leak** в `graphql_client.py` — нарушение NFR-002.

---

## Цель завершения этого этапа

Чтобы после прохождения плана выполнялось:

1. `pytest apps/agents/ingest_agent/tests/` зелёный без mock LLM (только
   deterministic unit-tests, fixtures для round-trip).
2. `grep -rE "import neo4j|cypher|DATABASE_URL|NEO4J_" apps/agents/ingest_agent/`
   возвращает пусто.
3. Dry-run прогон на `tests/fixtures/sample_article.docx` через Flask
   возвращает 200 и пишет JSON-draft в `uploads/drafts/`.
4. LLM retry path покрыт unit-тестом.
5. README содержит пример `mode=dry_run` и `mode=full`.
6. Никаких `45.155.102.84` в коде.
7. Dedup, draft_saver, validators — стабильные (один `searchEntities` per
   candidate, один `save_draft` per run).

---

## План реализации

### Block 1. Устранить дублирование GraphQL transport (FR-015)

- **T1.1 [FR-015]** Удалить `apps/agents/ingest_agent/graphql_client.py`.
  Оставить тонкую deprecated-обёртку в `use_graphql_client_example.py`,
  документирующую переход.
- **T1.2 [FR-015, NFR-002]** Подтвердить `shared/graphql/client.py` —
  единственный путь. Все места импорта в `apps/agents/ingest_agent/`
  переписать на `from apps.agents.shared.graphql.client import GraphQLClient`.
- **T1.3** Удалить хардкод IP/endpoint. Если где-то останется fallback —
  только на local default в config.py.
- **Checklist**: `grep -RE "import graphql_client|45.155.102.84" apps/agents/ingest_agent/`.

### Block 2. Гармонизировать extraction/schemas.py с contract_schemas.py

- **T2.1** Переименовать поля в `extraction/schemas.py`:
  - `ExtractedEntity`: `name → label`, сохранить `temp_id` и `confidence`
  - `ExtractedRelation`: `source_temp_id → from_temp_id`,
    `target_temp_id → to_temp_id`, добавить обязательное `temp_id`
- **T2.2** Добавить `chunk_index` и `quote` в `ExtractedEntity` и
  `ExtractedRelation` (перенести из `pipeline/types.py`).
- **T2.3** Обновить `extraction/prompts.py` так, чтобы LLM schema
  совпадала с Pydantic schema (одна общая JSON schema).
- **T2.4** Удалить `_convert_entities/_convert_relations` из orchestrator.
  orchestrator конвертирует только в `ExtractionResult` через
  `model_validate`.
- **Checklist**: `extract_from_chunks` возвращает `ExtractionResult`, который
  прямым `model_validate` идёт в draft_builder.

### Block 3. Чистка api/routes.py

- **T3.1** Перевести API route на единый контракт ответа:
  {"status": "...", "errorCode": "...", "message": "...", "warnings": [...]}.
- **T3.2** Перевести `mode` в enum `Literal["dry_run", "full"]`,
  запретить "auto" (либо явно документировать).
- **T3.3** Разделять HTTP код: валидный draft saved → 200; CRITICAL errors с
  сохранённым draft → 200 с warnings; validation errors → 400; LLM errors →
  502; GraphQL/transient → 503.
- **T3.4** api/schemas.py заполнить Pydantic-схемой запроса/ответа.

### Block 4. Errors hygiene

- **T4.1 [NFR-002]** Гарантировать `error.safe_message` без stack trace
  ни в одном пути. Все вызовы `DraftSaveFailedError(str(error))` →
  `DraftSaveFailedError()` (только classVar message).
- **T4.2** Спрятать raw str в лог (`LOG.exception`), не в response.
- **T4.3** Добавить класс `LogRedactor`, который вычищает
  `GRAPHQL_INTERNAL_TOKEN|Bearer` из всех строк перед логированием.
- **Checklist**: `grep -E "traceback|format_exc" apps/agents/ingest_agent/`
  пусто.

### Block 5. Numeric extraction (FR-004 / SC-002)

- **T5.1** Создать `extraction/numeric_extractor.py` со списком regex
  шаблонов (значение + единица) и функцией `extract_numeric_hints(chunk)`.
- **T5.2** Интегрировать в LLM prompt: «put numbers into `properties.value`
  / `properties.unit` and ALWAYS include raw `quote` in `evidence.quote`».
- **T5.3** Валидация: relation/entity типа `Property` обязаны иметь
  `attributes` или `description` со значением И `evidence.quote` (не пустой).
- **T5.4** Тест на POS/NEG числа, дробные, проценты, температуры.

### Block 6. LLM retry policy (FR-005)

- **T6.1** Расширить `extractor.extract_from_chunk` вторым вызовом
  `complete_json` при `LLMInvalidJSONError` с добавлением
  `"Previous response was invalid JSON. Re-emit valid JSON only."`.
- **T6.2** После 2-й неудачи — raise `ExtractionFailedError` (стабильный код).
- **T6.3** Unit-тест с mock LLM: первый вызов возвращает `not-json`,
  второй — валидный JSON → возвращается `ExtractionResult`.
- **T6.4** Unit-тест: обе попытки invalid → `ExtractionFailedError`.

### Block 7. Retry для GraphQL transport (FR-014)

- **T7.1** В `apps/agents/ingest_agent/matching/entity_matcher.py` добавить
  декоратор `retry_network_only` через `urllib3.Retry` или собственный.
  Политика: max 2 попытки, только `requests.RequestException` и `5xx`.
  `4xx` и `GraphQLClientError` (валидация) — пропускаются.
- **T7.2** Аналогично для `save_draft` — retry на 5xx/network.
- **T7.3** Тесты с mock `requests.Session`.

### Block 8. Static-check gates (SC-006 / SC-007)

- **T8.1** Добавить `tests/test_static_gates.py`:
  - `grep -rE "import neo4j|from neo4j" apps/agents/ingest_agent/` пусто
  - `grep -rE "DATABASE_URL|NEO4J_|45\\.155\\.|bolt://" apps/agents/ingest_agent/` пусто
  - `grep -rE "(CYPHER|MATCH \\(.+\\) RETURN)" apps/agents/ingest_agent/` пусто
  - `prompts/*` не содержат `GRAPHQL_ENDPOINT|GRAPHQL_TOKEN`
- **T8.2** Поставить test на pre-commit.
- **T8.3** Зафиксировать в CI workflow (если есть).

### Block 9. Numeric + Property evidence contract unit-tests

- **T9.1** `tests/test_numeric_extractor.py` — POS, NEG, дробные,
  percent/°C/MPa, ambiguous-unit case (warning).
- **T9.2** `tests/test_draft_builder.py` дополнить: `Property`-type
  entity без quote → CRITICAL warning + draft всё равно сохраняется.
- **T9.3** Test: AMBIGUOUS_UNIT warning severity WARNING.

### Block 10. Fixtures (SC-001)

- **T10.1** Добавить `tests/fixtures/loader.py`, который генерирует
  in-memory PDF (через `reportlab`/`pypdf`) и DOCX (через `python-docx`)
  без сетевых вызовов.
- **T10.2** Fixture `sample_article.pdf` с 3+ страницами (включая одну с
  малым текстом для LOW_TEXT_PAGE) и 2+ известными `Material/Process` в
  тексте.
- **T10.3** Fixture `sample_report.docx` с заголовками, одной таблицей
  и одним `uses_material`-relation.
- **T10.4** Кросс-тест: `extract_from_chunks(chunks) → build_draft_payload
  → payload.model_dump` round-trip через pydantic.

### Block 11. Logging / observability (NFR-002)

- **T11.1** `logging_config.py` — JSON Lines, добавить `request_id`,
  операция, `entity_count`, file size, `tokens_redacted=True`.
- **T11.2** Sanitise: `*TOKEN*` → `<redacted>` автоматически.
- **T11.3** Логировать попытки LLM / dedup / draft save с
  operation outcome + duration.

### Block 12. Health + observability endpoints

- **T12.1** `/health` изменён на readiness: проверяет доступность
  GraphQL endpoint (например, `__typename` query), проверяет наличие
  `OPENAI_API_KEY`.
- **T12.2** `/readyz` — liveness (просто жив).
- **T12.3** `/metrics` (опционально) — счётчики прогонов ingest.

### Block 13. End-to-end smoke test

- **T13.1** `scripts/smoke_ingest.py`: берёт fixtures, прогоняет
  orchestrator с stubbed LLM, проверяет:
  - chunks ≥ 1
  - warnings содержит `DRAFT_SAVE_NOT_IMPLEMENTED` (потому что backend
    mutation ещё не реализована)
  - serialised JSON-draft readability
- **T13.2** Локальная команда `make demo` (Makefile), которая стартует
  Flask и прогоняет smoke через curl.

### Block 14. Documentation

- **T14.1** `apps/agents/ingest_agent/README.md` дополнить:
  - режимы `full` и `dry_run`,
  - пример curl с fixture,
  - локация сериализованных drafts,
  - retry policy,
  - стабильные error codes,
  - где задаются `DEDUP_MATCH_THRESHOLD`.
- **T14.2** `readme.md` верхнего уровня — короткий блок про
  `compose up ingest_agent` + ссылка на ingest README.

### Block 15. Cleanup / archive

- **T15.1** `use_graphql_client_example.py` → `docs/examples/archived/`.
- **T15.2** Удалить хардкод локальной директории в `graphql_client.py`
  (см. Block 1).
- **T15.3** `apps/agents/ingest_agent/uploads/` — пример fixture-cleanup.

---

## Приоритеты и порядок реализации

| Phase | Blocks | Результат после Phase |
|---|---|---|
| Phase 1. Базовый repair  | Block 1, Block 2, Block 3 | Стабильный orchestrator с одним GraphQL transport, enum-mode, чистый routes. |
| Phase 2. Validation rigor | Block 4, Block 5, Block 6, Block 7 | Полная pydantic + numeric + retry покрытие. |
| Phase 3. Static safety   | Block 8 | grep-тесты ловят регрессии. |
| Phase 4. Реалистичные тесты | Block 9, Block 10, Block 13, Block 15 | Round-trip через реальные fixtures, smoke. |
| Phase 5. Observability + docs | Block 11, Block 12, Block 14, Block 15 | Health, логирование, документация. |

Phase 1: **critical**. Должен пройти перед любым e2e.
Phase 2: важно, потому что покрывает большинство SC-001..SC-007.
Phase 3–4: делает план воспроизводимым.
Phase 5: polish.

## Где хранить прогресс

В Tasks-инструменте `TaskCreate` отмечать задачи как `in_progress` /
`completed` с bucket-тегами `[B#]` по аналогии со spec 002 tasks.md.

---

## Acceptance по итогу прохождения плана

- `python3 -m pytest apps/agents/ingest_agent/tests/` — зелёный.
- `grep -rE "import neo4j|cypher|DATABASE_URL|NEO4J_|45\\.155\\.|bolt://"
  apps/agents/ingest_agent/` — пусто.
- `curl -F file=@tests/fixtures/sample_article.pdf -F mode=dry_run
  http://localhost:8000/ingest/document` — 200, payload в
  `apps/agents/ingest_agent/uploads/drafts/`.
- README + .env.example + Dockerfile синхронизированы.
- `docker compose up -d --build ingest_agent` стартует без БД-зависимостей.
- `make demo` проходит на host (без LLM-ключа → dry-run JSON-draft).
