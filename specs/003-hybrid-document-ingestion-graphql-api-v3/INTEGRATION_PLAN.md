# Подготовка к интеграции ingest_agent ↔ Neo4j ↔ S3

Дата: 2026-07-03
Цель: сделать контур `local file → ingest_agent → GraphQL mutation → Neo4j +
S3` замкнутым end-to-end. Сейчас граф-часть работает (`saveDocumentExtractionDraft`
ещё нет), S3-стек уже частично готов (`apps/web/src/lib/s3.ts` +
`@aws-sdk/client-s3` + `@aws-sdk/s3-request-presigner` уже подключены).

Документ делит работу на **3 фазы** минимально-инвазивных изменений.

---

## Аудит существующего состояния

| Слой | Состояние | Файл |
|---|---|---|
| S3 client wrapper | ✅ реализован | `apps/web/src/lib/s3.ts` |
| FileStorage interface | ✅ | `apps/web/src/lib/s3.ts:48` |
| In-memory impl для тестов | ✅ | `apps/web/src/lib/s3.ts:201` |
| S3 ENV vars | ✅ в `.env.example` | `apps/web/.env.example:62-72` |
| `getFileStorage()` factory | ✅ | `apps/web/src/lib/s3.ts:276` |
|Тест `s3` storage| ✅ | `apps/web/src/lib/s3.test.ts` |
| Presigner SDK | ✅ dependency | `apps/web/package.json` (`@aws-sdk/s3-request-presigner`) |
| `Neo4jGraphQL` driver | ✅ | `apps/web/src/graphql/neo4j-graphql.ts` |
| `:UploadedFile` Schema | ✅ | `apps/web/src/graphql/schema/service.graphql:12` |
| `:GraphChange` Schema | ✅ | `apps/web/src/graphql/schema/service.graphql:28` |
| `saveDocumentExtractionDraft` mutation | ❌ | missing в `custom-queries.graphql` |
| `:ExtractionDraft` GraphChange schema | ❌ | missing — нужно расширить |
| ingest_agent: backend mutation call | ⚠️ есть stub но raise "not implemented" | `apps/agents/shared/graphql/client.py:143` |
| Local storage provider (compose dev) | ❌ нужен (или IAM/MinIO) | — |

**Резюме**: S3 SDK готов, осталось подключить его в `saveDocumentExtractionDraft`
resolver + создать новую схему для `:ExtractionDraft` + расширить `UploadedFile`
use case + подружить ingest_agent.

---

## Цель этой фазы

Замыкание цикла ingestion с минимальным удалением по поверхности:

1. **Backend** получает новую mutation `saveDocumentExtractionDraft` (реальная,
   не raise). Эта мутация:
   - Загружает бинарь в S3 (через `getFileStorage()`), получает
     `{s3Bucket, s3ObjectKey, sizeBytes, checksum}`.
   - Создаёт / merge'ит `:UploadedFile` узел с `id = uploadedFileId`.
   - Создаёт `:ExtractionDraft` узел с payload + warnings + status.
   - Создаёт `:GraphChange` запись с `action="extraction_draft_saved"`.
   - Подключает кандидаты: для `existingEntityId != null` → пишет
     `:EXTRACTED_FROM` relation с evidence properties; для
     `existingEntityId == null` → создаёт новые Material/Process/etc узлы
     в транзакции.
   - Возвращает preview + count summary.

2. **Ingest_agent** в режиме `full` (не dry-run) реально вызывает mutation и
   принимает возвращённый preview/counts.

3. **Ingest_agent** поддерживает опциональный режим `auto_full` который:
   - Если `OPENAI_API_KEY` есть и backend не возвращает "not implemented" → полный save.
   - Если backend ещё не реализовал → degrade в dry-run.
   - Уже работает.

4. **Compose**: `neo4j + web + ingest_agent + minio (или local-fs)`.

---

## Фаза 1. Backend: saveDocumentExtractionDraft + LocalStorage gate

**Цель**: замкнуть путь local file → S3 → Neo4j без реального S3 (используем
LocalStorageProvider по feature-flag).

### 1.1. Расширить GraphQL schema (custom-queries.graphql)

```graphql
input SaveDocumentExtractionDraftInput {
  ingestionId: ID!
  uploadedFileId: ID!     # opaque; identifies the file we just uploaded
  uploadedFile: UploadedFileAttachmentInput!  # NEW: metadata for S3 upload
  document: ExtractedDocumentInput!
  entities: [ExtractedEntityInput!]!
  relations: [ExtractedRelationInput!]!
  warnings: [ExtractionWarningInput!]
}

input UploadedFileAttachmentInput {
  fileName: String!
  mimeType: String!
  sizeBytes: BigInt
  base64Content: String!  # base64 of file bytes (acceptable for small PDFs)
  contentEncoding: String  # optional
}

enum EntityDraftAction {
  CREATE
  REUSE
}
```

Также добавить enum'ы из spec:

```graphql
enum EvidenceInputSeverity { INFO WARNING CRITICAL }
enum DocumentDraftTypeTest { ... }  # ALL same as DocumentType from migration

extend type Mutation {
  saveDocumentExtractionDraft(
    input: SaveDocumentExtractionDraftInput!
  ): SaveDocumentExtractionDraftPayload!
}

type SaveDocumentExtractionDraftPayload {
  ingestionId: ID!
  uploadedFileId: ID!
  status: String!
  summary: String!
  extractedEntityCount: Int!
  extractedRelationCount: Int!
  matchedEntityCount: Int!
  newEntityCandidateCount: Int!
  warningCount: Int!
  preview: ExtractionPreviewPayload!
  createdEntityIds: [ID!]!
  reusedEntityIds: [ID!]!
  createdRelationIds: [ID!]!
}

type ExtractionPreviewPayload {
  entities: [ExtractedEntityPreview!]
  relations: [ExtractedRelationPreview!]
  warnings: [ExtractionWarningInput!]
}

type ExtractedEntityPreview {
  clientId: ID!
  existingEntityId: ID
  type: String!
  label: String!
  confidence: Float!
  evidence: EvidenceInput
}

type ExtractedRelationPreview { ... }
```

### 1.2. Новые GraphQL nodes в service.graphql

```graphql
type ExtractionDraft @node {
  id: ID!                       # = ingestion.opaque id ("ing_local:<sha>")
  uploadedFileId: ID!
  status: String!
  summary: String
  document: ExtractedDocumentInput
  warnings: [ExtractionWarningInput!]
  createdAt: DateTime!
  createdBy: String
  source: String

  sourceFile: UploadedFile!
    @relationship(type: "EXTRACTED_FROM", direction: OUT)

  extractedEntities: [Material!]!
    @relationship(type: "DRAFT_ENTITY", direction: OUT)
  extractedProcesses: [Process!]!
    @relationship(type: "DRAFT_ENTITY", direction: OUT)
  extractedEquipment: [Equipment!]!
    @relationship(type: "DRAFT_ENTITY", direction: OUT)
  extractedProperties: [Property!]!
    @relationship(type: "DRAFT_ENTITY", direction: OUT)
  extractedExperts: [Expert!]!
    @relationship(type: "DRAFT_ENTITY", direction: OUT)
  extractedFacilities: [Facility!]!
    @relationship(type: "DRAFT_ENTITY", direction: OUT)
  extractedRelations: [DraftRelation!]!
    @relationship(type: "DRAFT_RELATION", direction: OUT)
}

# Reuses existing evidence schema for provenance
type DraftRelation @node {
  id: ID!
  type: String!
  label: String!
  confidence: Float
  sourcePage: Int
  sourceLocator: String
  sourceText: String
  evidence: EvidenceProperties
  createdAt: DateTime
  createdBy: String

  fromEntity: [Material!]!
    @relationship(type: "DRAFT_REL_FROM", direction: OUT)
  toEntity: [Material!]!
    @relationship(type: "DRAFT_REL_TO", direction: OUT)
  draft: ExtractionDraft!
    @relationship(type: "DRAFT_REL_DRAFT", direction: IN)
}
```

### 1.3. New resolver: `extraction-drafts.ts`

Псевдо-флоу внутри `apps/web/src/graphql/resolvers/extraction-drafts.ts`:

```ts
async function saveDocumentExtractionDraft(_, args, ctx) {
  const { input } = args;

  // 1. persisted UploadedFile: create-or-merge by uploadedFileId.
  //    Upload bytes to S3 (or LocalStorageProvider).
  const storage = getFileStorage();
  const bytes = Buffer.from(input.uploadedFile.base64Content, "base64");
  const checksum = sha256(bytes);
  const storage_key = `extraction/${input.uploadedFileId}/${input.uploadedFile.fileName}`;

  const metadata = await storage.uploadFile({
    key: storage_key,
    body: bytes,
    contentType: input.uploadedFile.mimeType,
    metadata: {
      "original-name": input.uploadedFile.fileName,
      "ingestion-id": input.ingestionId,
    },
  });

  const session = ctx.driver.session();
  try {
    await session.executeWrite(async (tx) => {
      // 2. Find-or-create UploadedFile by id
      await tx.run(`
        MERGE (uf:UploadedFile { id: $uploadedFileId })
        SET uf.fileName = $fileName,
            uf.mimeType = $mimeType,
            uf.sizeBytes = $sizeBytes,
            uf.s3Bucket = $bucket,
            uf.s3ObjectKey = $key,
            uf.checksum = $checksum,
            uf.uploadedAt = datetime()
      `, { uploadedFileId: input.uploadedFileId, fileName: ..., mimeType: ..., sizeBytes: ..., bucket: metadata.bucket, key: metadata.key, checksum });

      // 3. Create ExtractionDraft
      await tx.run(`
        CREATE (draft:ExtractionDraft {
          id: $ingestionId,
          status: "draft_saved",
          summary: $summary,
          createdAt: datetime(),
          createdBy: "ingest_agent",
          source: "ingest_agent"
        })
      `, { ingestionId: input.ingestionId, summary: input.document.summary ?? "" });

      await tx.run(`
        MATCH (d:ExtractionDraft {id: $ingestionId}), (uf:UploadedFile {id: $uploadedFileId})
        MERGE (d)-[r:EXTRACTED_FROM]->(uf)
        SET r.createdAt = datetime()
      `, { ingestionId: input.ingestionId, uploadedFileId: input.uploadedFileId });

      // 4. For each entity: if existingEntityId -> link; if CREATE new.
      // MERGE (d)-[:DRAFT_ENTITY]->(:Material { id: eid }) etc.
      // For new entities:
      //   - build node label by type
      //   - id = sha256(label+type) or uuid4
      //   - MERGE (d)-[:DRAFT_ENTITY]->(<label>) // safer to use MERGE on (Material {name: $label})

      // 5. For each relation: create DraftRelation node and link from/to.
      //   MERGE (dr:DraftRelation {id: $relId}) SET ...
      //   MATCH (d)-[:DRAFT_ENTITY]->(from), MATCH (d)-[:DRAFT_ENTITY]->(to)
      //   MERGE (dr)-[:DRAFT_REL_FROM]->(from) etc.

      // 6. Create GraphChange record.
      await tx.run(`
        CREATE (gc:GraphChange {
          id: randomUUID(),
          action: "extraction_draft_saved",
          entityType: "ExtractionDraft",
          entityId: $ingestionId,
          summary: $summary,
          details: $details,
          createdAt: datetime(),
          createdBy: "ingest_agent",
          source: "ingest_agent"
        })
      `, { ingestionId: input.ingestionId, summary, details });
    });
  } finally {
    await session.close();
  }

  // 7. After commit, return counts & preview.
  return {
    ingestionId: input.ingestionId,
    uploadedFileId: input.uploadedFileId,
    status: "draft_saved",
    summary,
    ...
  };
}
```

Псевдо-flow конкретный — см. ниже в T1.4.

### 1.4. Node-format for entity merging

Для `CREATE-action` сущностей используем:

```cypher
MERGE (n:`${entityType}` { id: $candidateId })
ON CREATE SET
  n.name = $label,
  n.description = $description,
  n.createdAt = datetime(),
  n.createdBy = "ingest_agent"
ON MATCH SET
  n.description = coalesce(n.description, $description)
```

`candidateId` = префиксный opaque id (`local-material-<sha256(label.lower())[:16]>`)
используем чтобы id был стабильным и детерминированным (повторный прогон
того же label приведёт к merge, не дубликату).

### 1.5. Attach resolver

```ts
// neo4j-graphql.ts
import { attachCustomMutationResolvers } from "@/graphql/resolvers/extraction-drafts";

attachCustomMutationResolvers(extendedSchema);
```

### 1.6. LocalStorageProvider

Создать `apps/web/src/lib/storage/LocalFileStorage.ts` — реализация
`FileStorage` поверх `fs/promises` в `data/uploads/` (или
`UPLOADED_FILES_DIR` env).

```ts
export class LocalFileStorage implements FileStorage {
  readonly backend = "local";
  constructor(private readonly rootDir: string) {}

  async ensureBucket(): Promise<void> {
    await fs.mkdir(this.rootDir, { recursive: true });
  }

  async uploadFile(input: UploadFileInput): Promise<UploadedFileMetadata> {
    const targetPath = path.resolve(this.rootDir, input.key);
    await fs.mkdir(path.dirname(targetPath), { recursive: true });
    await fs.writeFile(targetPath, input.body);
    return {
      bucket: "local",
      key: input.key,
      originalName: input.metadata?.["original-name"] ?? basename(input.key),
      contentType: input.contentType,
      sizeBytes: byteLengthOf(input.body),
      uploadedAt: new Date().toISOString(),
    };
  }

  async readFile(key: string): Promise<Uint8Array> {
    const p = path.resolve(this.rootDir, key);
    return await fs.readFile(p);
  }

  async deleteFile(key: string): Promise<void> {
    await fs.unlink(path.resolve(this.rootDir, key));
  }

  async listMetadata(): Promise<UploadedFileMetadata[]> {
    // walk local tree → reconstruct metadata (optional).
    throw new Error("...");
  }
}
```

Включение через ENV: `FILE_STORAGE_BACKEND=local` (default: `s3`).

`getFileStorage()` разводит по флагу.

### 1.7. Jest/Node tests для resolverа

`apps/web/src/graphql/resolvers/extraction-drafts.test.ts`:

```ts
// Use InMemoryFileStorage from s3.ts.
// Set up a mock driver with transaction tx-spy.
// Assert:
//   - UploadedFile node with correct s3ObjectKey
//   - ExtractionDraft + relations
//   - candidate entities (CREATE | REUSE branches)
//   - DraftRelation nodes
//   - GraphChange record
```

---

## Фаза 2. ingest_agent ↔ backend mutation

**Цель**: ingest_agent в режиме `full` проходит через mutation без dry-run.

### 2.1. Реализовать `save_document_extraction_draft` в shared client

Файл `apps/agents/shared/graphql/client.py:139` сейчас raise. Заменить на
реальный вызов:

```python
def save_document_extraction_draft(self, payload):
    data = self.execute(
        SAVE_DOCUMENT_EXTRACTION_DRAFT_MUTATION,
        {"input": payload},
    )
    return SaveDocumentExtractionDraftResult.from_graphql(
        data.get("saveDocumentExtractionDraft")
    )
```

`SAVE_DOCUMENT_EXTRACTION_DRAFT_MUTATION` пробросить в
`apps/agents/shared/graphql/queries.py`.

### 2.2. Payload с base64b content (чтобы не требовать multipart upload)

Здесь есть развилка:
- **A): base64 в payload-e** — самый простой, но тяжёлый (33% overhead).
- **B): presigned URL + POST**: backend создаёт presigned URL, ingest_agent
  сам «заливает» bytes, потом вызывает mutation.

Делаем **A** для первой итерации (≤ 25 MB файлы), чтобы не плодить
resolver-ов. B — отдельный ticket.

### 2.3. draft_serializer.py — новая функция

`apps/agents/ingest_agent/draft/draft_serializer.py`:

```python
def read_file_as_b64(local_path: Path) -> dict:
    content = local_path.read_bytes()
    return {
        "fileName": local_path.name,
        "mimeType": Mime.from_path(local_path),
        "sizeBytes": len(content),
        "base64Content": base64.b64encode(content).decode("ascii"),
    }
```

Передаётся в `draft_input` как `input.uploadedFile`.

### 2.4. Удалить old `ingest_agent/graphql_client.py` (Block 1 из PLAN.md)

Архивировать в `docs/examples/archived/graphql_client_legacy.py` чтобы
не мешать.

### 2.5. Режим `auto` явно задокументировать

`api/routes.py` принимает `Literal["dry_run", "auto", "full"]`:
- `dry_run` — никогда не отправляет в backend.
- `full` — всегда пытается send (если backend not implemented → error).
- `auto` (default) — пытается send; если get "not implemented" → degrade в dry-run.
  Уже реализовано в `draft_builder.save_draft`.

### 2.6. Тесты для интеграции

`apps/agents/ingest_agent/tests/test_draft_builder.py` дополнить:
- End-to-end через mock `GraphQLClient`: payload без base64 + base64-section,
  mock return `SAVE_OK` → status SAVED, preview весь.
- base64 content максимум binary.

---

## Фаза 3. Compose + ENV

**Цель**: 1 команда `docker compose up` → запускается весь ingestion stack.

### 3.1. Поднять local storage

`docker-compose.yml` дополняется:
- `minio` (или положиться на local-fs backend).

```yaml
  minio:
    image: minio/minio:RELEASE.2024-08-29T01-40-52Z
    command: server /data --console-address ":9001"
    environment:
      MINIO_ROOT_USER: nornickel
      MINIO_ROOT_PASSWORD: nornickel-secret
    ports: ["9000:9000", "9001:9001"]
    volumes: [minio_data:/data]

volumes:
  minio_data:
```

`web` сервис получает:
```yaml
  web:
    environment:
      S3_ENDPOINT_URL: http://minio:9000
      S3_BUCKET: nornickel-research-graph
      S3_REGION: us-east-1
      AWS_ACCESS_KEY_ID: nornickel
      AWS_SECRET_ACCESS_KEY: nornickel-secret
      S3_FORCE_PATH_STYLE: "true"
      FILE_STORAGE_BACKEND: s3
```

### 3.2. Передать endpoint в ingest_agent

`ingest_agent` уже использует `GRAPHQL_ENDPOINT`. Для пресигнед-upload
endpoint не нужен — base64-base solves it. Но если решим делать
presigned-upload позже, добавим `PRESIGN_URL` env.

### 3.3. Прокинуть `compose`-volume для upload-recovery

`uploads/` volume для ingest_agent уже есть в compose.

### 3.4. DEFAULT_FILE_STORAGE_BACKEND flag

`web/src/lib/s3.ts:getFileStorage()`:

```ts
export function getFileStorage(): FileStorage {
  if (activeStorage) return activeStorage;
  const backend = process.env.FILE_STORAGE_BACKEND ?? "s3";
  activeStorage = backend === "local"
    ? new LocalFileStorage(process.env.UPLOADED_FILES_DIR ?? "data/uploads")
    : new S3CompatibleFileStorage();
  return activeStorage;
}
```

---

## Фаза 4. Smoke + e2e

### 4.1. Локальный smoke без backend mutation

`scripts/smoke_ingest.py` берёт `tests/fixtures/*.pdf`, прогоняет
через ingest_agent с stubbed LLM, ожидает dry-run JSON.

### 4.2. End-to-end test с локальным Neo4j

`scripts/e2e_ingest_neo4j.py`:
- Стартует временный Neo4j (или использует `compose up -d neo4j`).
- Стартует web dev server.
- Стартует ingest_agent.
- Прогоняет fixtures через full-mode.
- Поиск по графе через GraphQL → проверяет созданный `ExtractionDraft`,
  `UploadedFile`, `:Material`, `:DraftRelation`.
- Удаляет тестовые узлы post-test (rollback).

### 4.3. CI integration

Запускать эти тесты в CI на PR.

---

## Phase Sequence / Order of Implementation

Все блоки критичны; рекомендую такой порядок:

| # | Phase | Что блокирует |
|---|---|---|
| 1 | Phase 1.1 (Schema: upload mutation / ExtractedEntityInput) | Phase 1.4 (resolver), Phase 2.1 (client) |
| 2 | Phase 1.6 (LocalFileStorage + factory split + tests) | Phase 1.4 (resolver без local fallback) |
| 3 | Phase 1.4 (resolver) | Phase 2 (ingest) |
| 4 | Phase 1.5 (attach resolver) | Phase 2 |
| 5 | Phase 1.7 (resolver tests) | Phase 4 e2e |
| 6 | Phase 2.1 (Python client call) | Phase 2 tests |
| 7 | Phase 2.3 (draft_serializer base64) | Phase 2.1 |
| 8 | Phase 2.6 (tests) | Phase 4 e2e |
| 9 | Phase 3.1 (compose MinIO) | Phase 4 e2e |
| 10 | Phase 4.1/4.2 (smoke + e2e) | All |

Порядок: 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9/10.

---

## Acceptance criteria после этой фазы

- [ ] `pytest apps/agents/ingest_agent/tests/` зелёный;
- [ ] `pnpm --filter web test` (Node test runner) зелёный, включая
      новые resolver tests;
- [ ] `docker compose up -d --build neo4j web ingest_agent` работает;
- [ ] `curl -F file=@fixture.pdf http://localhost:8000/ingest/document`
      возвращает `status="draft_saved"` при включенной Phase 4 e2e;
- [ ] `:ExtractionDraft` виден через GraphQL: `query { extractionDrafts { id status } }`;
- [ ] `:UploadedFile` создан с `s3Bucket=local` или валидным S3 bucket;
- [ ] `:GraphChange` записан (`action=extraction_draft_saved`);
- [ ] новые `:Material` / `:Process` / `:DraftRelation` видны в БД;
- [ ] `grep -rE "import neo4j|cypher|DATABASE_URL|NEO4J_|45\.155\.|bolt://" apps/agents/`
      пусто (SC-006).

---

## Open questions для следующих фаз

1. **S3 vs LocalFileStorage**: в compose dev, project стандартно использует
   S3-compatible (`MinIO`). Если MinIO без `MINIO_ROOT_USER` не поднимут —
   fallback LocalFileStorage по `FILE_STORAGE_BACKEND=local`.

2. **createEntity MERGE policy**: текущий план использует
   `MERGE (n:Material { id: sha256(label) })`. Это означает что два
   разных документа с одинаковой этикеткой сливаются в один узел.
   Альтернатива: всегда создавать новые узлы (`CREATE` не `MERGE`).
   Эта развилка — на следующий bucket.

3. **Preview payload**: `ExtractionPreviewPayload` отдаёт preview
   сущностей/relations/warnings. Это новая фича — не описана явно в
   spec 003, но типично для ingestion. Требует отдельной проверки
   контракта.

4. **`auto_full` vs `dry_run` user-facing UX**: routes сейчас 200 на
   dry-run и full. Если хотим meaningful UX — добавить в response
   поле `mode_used: "dry_run" | "full"`.

5. **Tests fixture скачать**: где брать PDFs/DOCX для phase 4? Если
   в проекте нет — нужно либо сгенерировать, либо подключить внешний
   sample-archive. Самый простой: reportLab + python-docx для генерации.

---

## File-уровневый план изменений

| Файл | Изменение |
|---|---|
| `apps/web/src/graphql/schema/service.graphql` | + `ExtractionDraft` + `DraftRelation` nodes |
| `apps/web/src/graphql/schema/custom-queries.graphql` | + `SaveDocumentExtractionDraftInput`, `saveDocumentExtractionDraft` mutation |
| `apps/web/src/graphql/resolvers/extraction-drafts.ts` | новый resolver |
| `apps/web/src/graphql/neo4j-graphql.ts` | + attachCustomMutationResolvers |
| `apps/web/src/lib/storage/LocalFileStorage.ts` | new |
| `apps/web/src/lib/s3.ts` | + дорожка через `FILE_STORAGE_BACKEND` env |
| `apps/web/.env.example` | + `FILE_STORAGE_BACKEND`, `UPLOADED_FILES_DIR` |
| `apps/web/src/graphql/resolvers/extraction-drafts.test.ts` | new |
| `apps/agents/shared/graphql/queries.py` | + `SAVE_DOCUMENT_EXTRACTION_DRAFT_MUTATION` |
| `apps/agents/shared/graphql/client.py` | реальный вызов вместо raise |
| `apps/agents/shared/graphql/types.py` | расширить парсинг payload |
| `apps/agents/ingest_agent/draft/draft_serializer.py` | new (base64) |
| `apps/agents/ingest_agent/draft/draft_builder.py` | optional base64 attach |
| `apps/agents/ingest_agent/api/routes.py` | + `Literal["dry_run","full","auto"]` |
| `apps/agents/ingest_agent/README.md` | обновить docs по режимам |
| `docker-compose.yml` | + `minio` + сетевые ENV для web |
| `scripts/e2e_ingest_neo4j.py` | new |
| `scripts/smoke_ingest.py` | new |
| `tests/fixtures/sample_article.pdf` + `.docx` | new |

---

## Что делать СЕЙЧАС прямо:

Phase 1.1 → Phase 1.4 → Phase 1.5 → Phase 1.6 → Phase 1.7 → Phase 2.1.

То есть:
1. Schema в custom-queries.graphql + service.graphql (mutations, types, nodes).
2. LocalFileStorage провайдер + factory split.
3. Resolver `saveDocumentExtractionDraft` с transaction.
4. Attach в neo4j-graphql.
5. Resolver tests с InMemoryFileStorage.
6. Python: переписать `apps/agents/shared/graphql/client.py:save_document_extraction_draft` чтобы реально вызывал mutation.
7. draft_serializer (base64).
8. Тесты ingest_agent на base64 + mock client.
9. Smoke + e2e скрипты.

Скажите, с какого блока начинаем. По умолчанию — Phase 1.1.
