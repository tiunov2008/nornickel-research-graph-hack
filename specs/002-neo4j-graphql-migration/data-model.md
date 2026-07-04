# Data Model: Neo4j GraphQL Migration

## Entity Types

### Material

- **Fields**: `id`, `name`, `description`, `composition`, `category`, `createdAt`, `updatedAt`
- **Relationships**: Used by experiments and processes through evidence-bearing relationships.
- **Validation**: `id` and `name` are required.

### Process

- **Fields**: `id`, `name`, `description`, `processType`, `temperature`, `pressure`, `duration`, `medium`, `createdAt`, `updatedAt`
- **Relationships**: Connected from experiments as operating conditions; can use materials and operate at facilities.
- **Validation**: `id` and `name` are required.

### Equipment

- **Fields**: `id`, `name`, `description`, `equipmentType`, `manufacturer`, `facilityName`, `createdAt`, `updatedAt`
- **Relationships**: Can operate at a facility.
- **Validation**: `id` and `name` are required.

### Property

- **Fields**: `id`, `name`, `value`, `unit`, `propertyType`, `createdAt`, `updatedAt`
- **Relationships**: Produced by experiments as outputs.
- **Validation**: `id` and `name` are required.

### Experiment

- **Fields**: `id`, `label`, `title`, `result`, `conclusion`, `valueBefore`, `valueAfter`, `effectValue`, `effectDescription`, `unit`, `year`, `status`, `confidenceLevel`, `createdAt`, `updatedAt`
- **Relationships**: Uses materials, operates at processes/conditions, produces properties, is described in publications, is validated by experts, can contradict other experiments.
- **Validation**: `id` and `label` are required; multiple relationships per experiment are allowed.

### Publication

- **Fields**: `id`, `title`, `authors`, `year`, `doi`, `url`, `fileKey`, `s3Bucket`, `s3ObjectKey`, `sourceType`, `createdAt`, `updatedAt`
- **Relationships**: Describes experiments; can be validated by experts; can be described by uploaded files.
- **Validation**: `id` and `title` are required.

### Expert

- **Fields**: `id`, `name`, `organization`, `role`, `expertise`, `description`, `createdAt`, `updatedAt`
- **Relationships**: Validates experiments and publications.
- **Validation**: `id` and `name` are required.

### Facility

- **Fields**: `id`, `name`, `location`, `facilityType`, `description`, `createdAt`, `updatedAt`
- **Relationships**: Connected to processes and equipment operating at the facility.
- **Validation**: `id` and `name` are required.

### UploadedFile

- **Fields**: `id`, `fileName`, `mimeType`, `sizeBytes`, `s3Bucket`, `s3ObjectKey`, `checksum`, `uploadedAt`, `createdAt`, `updatedAt`
- **Relationships**: Described in or connected to a Publication.
- **Validation**: `id`, `fileName`, `s3Bucket`, and `s3ObjectKey` are required when binary storage succeeds.

### GraphChange

- **Fields**: `id`, `action`, `entityType`, `entityId`, `summary`, `details`, `createdAt`, `createdBy`, `source`
- **Relationships**: Affects exactly one migrated domain entity when possible.
- **Validation**: `id`, `action`, and `createdAt` are required.

## Relationship Types

- **USES_MATERIAL**: `Experiment -> Material`, `Process -> Material`
- **OPERATES_AT_CONDITION**: `Experiment -> Process`, `Process -> Facility`, `Equipment -> Facility`
- **PRODUCES_OUTPUT**: `Experiment -> Property`
- **DESCRIBED_IN**: `Experiment -> Publication`, `UploadedFile -> Publication`
- **VALIDATED_BY**: `Experiment -> Expert`, `Publication -> Expert`
- **CONTRADICTS**: `Experiment -> Experiment`
- **AFFECTED_ENTITY**: `GraphChange -> Material|Process|Equipment|Property|Experiment|Publication|Expert|Facility`

## Relationship Evidence

- **Fields**: `id`, `confidence`, `sourceText`, `sourcePage`, `sourceLocator`, `createdAt`, `updatedAt`, `createdBy`
- **Validation**: `id` is required for stable edge identity. Evidence fields are nullable when unavailable from legacy data.
- **Rule**: Do not fabricate confidence or source metadata during migration.

## Legacy Mapping

- `materials` -> `Material`
- `experiments` -> `Experiment`
- `regimes` -> `Process`
- `properties` -> `Property`
- `labs` -> `Facility`
- `equipment` -> `Equipment`
- `sources/documents` -> `Publication` and/or `UploadedFile`
- typed legacy relations -> approved relationship types with evidence metadata where available

## State and History Rules

- Migration-created records should preserve old identifiers where current UI/API/agent behavior depends on them.
- Significant migration and publication-file changes should create `GraphChange` records.
- Read operations are not graph changes and must not create `GraphChange` records.
- `ProcessingJob` and `AgentRun` are not part of v1 graph model.
