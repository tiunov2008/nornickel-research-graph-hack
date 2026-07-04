# Простая интеграция ingestion ↔ Neo4j ↔ S3 (v2)

Дата: 2026-07-03
Цель: сократить сложность. Минимум mutaion-логики, S3 через `FileStorage`
interface.

## Выбор (зафиксировано)

- `assistant_agent` — read-side, agent/tools (НЕ принимает файлы).
- `ingest_agent` — entrypoint для PDF/DOCX.
- Backend — единственная точка записи в Neo4j и S3.

**Решения (от user):**

1. **Upload-flow: 2 мутации (без presign).**
   - `uploadFile(base64Content, fileName, mimeType)` → сохраняет в S3,
     возвращает `uploadedFileId`.
   - `saveDocumentExtractionDraft(input.uploadedFileId)` → без bytes.

2. **Backend persistence: минимум.**
   - `:UploadedFile` (binary в S3 + metadata).
   - `:ExtractionDraft` — payload целиком в JSON-атрибуте (entities/relations/warnings/document).
   - `:GraphChange { action: "extraction_draft_saved" }`.
   - **Не создаём** новых `:Material`, `:DraftRelation` и т.п. — это
     берёт на себя отдельный future bucket (коммит).
   - Это значит: backend НЕ выполняет candidate-resolution — только
     "сохрани draft как preview".

## Архитектура

```
┌──────────────┐  multipart file
│ curl / UI    │ ──────────────────┐
└──────────────┘                   ▼
                  ┌─────────────────────────────────────────────┐
                  │ ingest_agent (Flask :8000)                   │
                  │                                              │
                  │ 1. parse → chunks → LLM → JSON               │
                  │ 2. dedup through searchEntities              │
                  │ 3. build SaveDocumentExtractionDraftInput    │
                  │      (entities + relations + warnings)       │
                  │ 4. base64 encode file (small PDFs)            │
                  └─────────────┬───────────────────────────────┘
                                │
                       GraphQL mutation #1
                                ▼
       ┌────────────────────────────────────────────────────┐
       │ mutation uploadFile(input)                         │
       │   1. decode base64 → bytes                          │
       │   2. storage = getFileStorage() ← FILE_STORAGE_BACKEND│
       │   3. session.executeWrite(tx):                      │
       │     MERGE (:UploadedFile {id: $uploadedFileId})     │
       │     SET s3Bucket, s3ObjectKey, checksum, …          │
       │   4. return UploadedFilePayload { id, bucket, key } │
       └─────────────────────────────────┬──────────────────┘
                                         │
                              GraphQL mutation #2
                                         ▼
       ┌─────────────────────────────────────────────────────┐
       │ mutation saveDocumentExtractionDraft(input)         │
       │   input: {                                          │
       │     ingestionId, uploadedFileId,                    │
       │     document, entities, relations, warnings         │
       │   }                                                 │
       │   1. session.executeWrite(tx):                      │
       │     MERGE (:ExtractionDraft {id: $ingestionId})      │
       │     SET payload = json($input),                     │
       │         status = "draft_saved",                     │
       │         summary = $summary                          │
       │     MERGE (d)-[:EXTRACTED_FROM]->(uploadedFile)     │
       │     CREATE (:GraphChange {                          │
       │       action: "extraction_draft_saved",             │
       │       entityId: $ingestionId,                       │
       │       source: "ingest_agent"                        │
       │     })                                              │
       │   2. session.executeRead:                           │
       │     COUNT entities/relations from payload           │
       │     return SaveDocumentExtractionDraftPayload { … } │
       └─────────────────────────────────┬──────────────────┘
                                         ▼
                       ┌─────────────────────────────┐
                       │ Neo4j + S3 / local-fs bucket│
                       └─────────────────────────────┘
```

## ID conventions

- `uploadedFileId` = `file_local:<sha256[:16]>` (opaque в ingest_agent,
  становится id узла `:UploadedFile`).
- `ingestionId` = `ing_local:<sha256[:16]>` (opaque → id узла
  `:ExtractionDraft`).
- **Нет** material/process/etc candidate-узлов и нет draft-relation
  узлов в этой фазе.

## Mutation contracts (на стороне backend)

### uploadFile

```graphql
input UploadFileInput {
  fileName: String!
  mimeType: String!
  base64Content: String!
  sizeBytes: BigInt
  checksum: String
}

type UploadedFilePayload {
  id: ID!                # opaque ключ, который ingest_agent шлёт обратно
  bucket: String!
  objectKey: String!
  sizeBytes: BigInt!
  checksum: String!
}

extend type Mutation {
  uploadFile(input: UploadFileInput!): UploadedFilePayload!
}
```

### saveDocumentExtractionDraft

```graphql
input SaveDocumentExtractionDraftInput {
  ingestionId: ID!
  uploadedFileId: ID!     # = UploadedFilePayload.id
  document: ExtractedDocumentInput!
  entities: [ExtractedEntityInput!]!
  relations: [ExtractedRelationInput!]!
  warnings: [ExtractionWarningInput!]
}

type SaveDocumentExtractionDraftPayload {
  ingestionId: ID!
  uploadedFileId: ID!
  status: String!                 # "draft_saved"
  summary: String!
  extractedEntityCount: Int!
  extractedRelationCount: Int!
  matchedEntityCount: Int!
  newEntityCandidateCount: Int!
  warningCount: Int!
}

extend type Mutation {
  uploadFile(input: UploadFileInput!): UploadedFilePayload!
  saveDocumentExtractionDraft(
    input: SaveDocumentExtractionDraftInput!
  ): SaveDocumentExtractionDraftPayload!
}
```

(Расширения типов `ExtractedEntityInput`, `ExtractedRelationInput`,
`EvidenceInput`, `ExtractionWarningInput`, `ExtractedDocumentInput`
остаются как в spec 003.)

## Storage abstraction

LocalFileStorage переключается через `FILE_STORAGE_BACKEND`:

```
apps/web/.env:
FILE_STORAGE_BACKEND=local  # dev → fs в apps/web/uploads/
# или
FILE_STORAGE_BACKEND=s3     # prod → MinIO/AWS S3
```

`getFileStorage()` раздаёт правильный backend.

## Что НЕ делаем в этой итерации

- Создание `:Material`, `:Process`, … кандидатов из draft payload — это
  отдельный `commitDocumentExtractionDraft` для будущей фазы.
- `:DraftRelation` — отдельная фаза.
- presigned URL — отдельная фаза.
- IngestionSession lifecycle — отдельная фаза.
- text_normalizer стадия — пропускаем (low-priority).

## Список файлов-изменений (минимальный объём)

| Файл | Что | ~Строк |
|---|---|---|
| `apps/web/src/graphql/schema/custom-queries.graphql` | + UploadFileInput, UploadedFilePayload, SaveDocumentExtractionDraftInput/Payload, 2 мутации | ~70 |
| `apps/web/src/graphql/schema/service.graphql` | + `:ExtractionDraft` узел | ~25 |
| `apps/web/src/graphql/resolvers/extraction-drafts.ts` | новый: реализует обе мутации | ~250 |
| `apps/web/src/graphql/resolvers/extraction-drafts.test.ts` | тесты резолвера с `InMemoryFileStorage` | ~150 |
| `apps/web/src/graphql/neo4j-graphql.ts` | + `attachCustomMutationResolvers` | ~5 |
| `apps/web/src/lib/storage/LocalFileStorage.ts` | fallback `FileStorage` | ~70 |
| `apps/web/src/lib/s3.ts` | env-based split | ~15 |
| `apps/web/.env.example` | + `FILE_STORAGE_BACKEND`, `UPLOADED_FILES_DIR` | ~5 |
| `docker-compose.yml` | + MinIO service + S3 env в web (опц.) | ~25 |

| Файл | Что | ~Строк |
|---|---|---|
| `apps/agents/shared/graphql/queries.py` | + `UPLOAD_FILE_MUTATION`, `SAVE_DOCUMENT_EXTRACTION_DRAFT_MUTATION` | ~50 |
| `apps/agents/shared/graphql/client.py` | + `upload_file`, реальный `save_document_extraction_draft` | ~50 |
| `apps/agents/shared/graphql/types.py` | + `UploadFileResult`, расширить `SaveDocumentExtractionDraftResult` | ~30 |
| `apps/agents/ingest_agent/draft/draft_serializer.py` | + `encode_file_for_upload`, build `UploadFileInput` | ~80 |
| `apps/agents/ingest_agent/draft/draft_builder.py` | + `build_upload_payload`, обновить логику `save_draft` на 2-step | ~100 |
| `apps/agents/ingest_agent/api/routes.py` | + явно `mode=full|dry_run|auto` | ~25 |
| `apps/agents/ingest_agent/pipeline/orchestrator.py` | 2-step save: uploadFile → saveDocumentExtractionDraft | ~30 |
| `apps/agents/ingest_agent/README.md` | обновить описание 2-step | ~30 |
| `apps/agents/ingest_agent/tests/test_draft_serializer.py` | новый | ~50 |
| `apps/agents/ingest_agent/tests/test_draft_builder.py` | дополнить (2-step, full mode) | ~80 |
| `apps/agents/ingest_agent/tests/test_orchestrator_wiring.py` | новый minimal-интеграция test | ~80 |
| `apps/agents/ingest_agent/use_graphql_client_example.py` | архивировать в `docs/examples/archived/` | — |
| `apps/agents/ingest_agent/ingest_agent/graphql_client.py` | удалить или архивировать | — |

**Backend**: ~580 строк. **Python**: ~525 строк. Тесты ~370 строк.

Объём меньше чем v1; меньше разных типов под ноду; кандидаты не
персистируются — только GraphChange логирует, что draft создан.

## Принципы

1. **Никаких новых nodes для entities / relations.** Backend просто
   запоминает payload как JSON. Commit (кандидат → реальный graph) —
   отдельный bucket.
2. **Одна транзакция, один `executeWrite`.** Никаких декомпозиций.
3. **S3 / local-fs за одним интерфейсом.** Никакого кода в resolver,
   который бы различал backend.
4. **No tokens / stack traces в messages.** `error.safe_message`.
5. **ingest_agent pytest-only + Node-test-only.** E2E типа
   `scripts/e2e_ingest_neo4j.py` — следующая итерация.

## Acceptance

- [ ] `pytest apps/agents/ingest_agent/tests/` зелёный.
- [ ] `pnpm --filter web test` зелёный для resolver tests.
- [ ] `curl -F file=fixture.pdf http://localhost:8000/ingest/document` →
      статус `draft_saved`, ответ с counts.
- [ ] После — в Neo4j: `:UploadedFile`, `:ExtractionDraft` (с JSON payload),
      `:GraphChange`.
- [ ] `grep -rE "import neo4j|cypher|DATABASE_URL|NEO4J_|bolt://" apps/agents/`
      пусто.
