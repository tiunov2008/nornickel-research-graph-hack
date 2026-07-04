# ingest_agent — Hybrid PDF/DOCX Ingestion Service (spec 003)

`ingest_agent` — это Python-сервис, который прогоняет локальный PDF/DOCX через
одиночный конвейер:

```text
PDF/DOCX → parser → chunker → LLM extractor → pydantic validation →
searchEntities (dedup) → saveDocumentExtractionDraft (через shared GraphQL API)
```

Версия 3. Подробная спецификация — `specs/003-hybrid-document-ingestion-graphql-api-v3/`.

## Архитектурные инварианты

- Python **не импортирует** `neo4j` и **не содержит** Cypher / SQL /
  graph credentials. Контракт — единственный путь к backend через shared
  GraphQL (`apps/agents/shared/graphql/client.py`).
- LLM используется **только** для structured JSON extraction. LLM не получает
  GraphQL endpoint / token / backend credentials.
- В v3 backend-мутация `saveDocumentExtractionDraft` ещё не реализована.
  Когда `shared/graphql/client.py.save_document_extraction_draft` бросает
  ошибку с маркером "not implemented", конвейер автоматически переходит в
  dry-run: payload сериализуется в `INGEST_UPLOAD_DIR/drafts/`,
  результату проставляется статус `draft_unavailable_backend_not_ready` и
  warning `DRAFT_SAVE_NOT_IMPLEMENTED`.

## Запуск

```bash
python -m ingest_agent.main
# или
python -m apps.agents.ingest_agent.main
```

Сервис слушает `:8000` (см. `docker-compose.yml`).

## Конфигурация (через `.env`)

Все секреты читаются из **корневого** файла
[`.env`](../../../.env), который является единственным источником
правды. См. канонический шаблон — [`/.env.example`](../../../.env.example).

`pydantic-settings` (см. `config.py`) читает переменные из локального
`.env` и автоматически подхватывает корневой, если локального нет:

| Env | Описание | Default |
|---|---|---|
| `GRAPHQL_ENDPOINT` | где backend exposed GraphQL | `http://localhost:3067/api/graphql` |
| `GRAPHQL_TOKEN`   | опциональный bearer-token | — |
| `LLM_MODEL`       | модель для structured JSON extraction | `claude-opus-4-8` |
| `OPENAI_API_KEY`  | ключ для OpenAI-compatible endpoint | — |
| `OPENAI_BASE_URL` | базовый URL | — |
| `DEDUP_MATCH_THRESHOLD` | порог для existingEntityId | `0.7` |
| `INGEST_UPLOAD_DIR` | локальная директория для загруженных файлов | `uploads` |

## HTTP-эндпойнты

- `GET /health` — liveness probe.
- `POST /ingest/document` (multipart, поле `file`) — запускает ingestion.
  Опциональное поле `mode=full|dry_run` (default: `full`).

## Стабильные internal error codes

`FILE_NOT_FOUND`, `FILE_NOT_AVAILABLE`, `UNSUPPORTED_DOCUMENT_TYPE`,
`EXTRACTION_FAILED`, `LLM_UNAVAILABLE`, `VALIDATION_FAILED`,
`DRAFT_SAVE_FAILED`, `DRAFT_SAVE_NOT_IMPLEMENTED`, `INTERNAL_ERROR`.

Стек-трейсы и токены **никогда** не возвращаются.
