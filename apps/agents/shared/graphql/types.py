from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Literal


EntityType = Literal[
    "Material",
    "Process",
    "Equipment",
    "Property",
    "Experiment",
    "Publication",
    "Expert",
    "Facility",
]

RelationshipType = Literal[
    "uses_material",
    "operates_at_condition",
    "produces_output",
    "described_in",
    "validated_by",
    "contradicts",
]

CANONICAL_ENTITY_TYPES: tuple[EntityType, ...] = (
    "Material",
    "Process",
    "Equipment",
    "Property",
    "Experiment",
    "Publication",
    "Expert",
    "Facility",
)

CANONICAL_RELATIONSHIP_TYPES: tuple[RelationshipType, ...] = (
    "uses_material",
    "operates_at_condition",
    "produces_output",
    "described_in",
    "validated_by",
    "contradicts",
)

GRAPHQL_ENTITY_TYPES = {
    "Material": "MATERIAL",
    "Process": "PROCESS",
    "Equipment": "EQUIPMENT",
    "Property": "PROPERTY",
    "Experiment": "EXPERIMENT",
    "Publication": "PUBLICATION",
    "Expert": "EXPERT",
    "Facility": "FACILITY",
}

_ENTITY_TYPE_BY_NORMALIZED = {
    entity_type.lower(): entity_type
    for entity_type in CANONICAL_ENTITY_TYPES
}
_ENTITY_TYPE_BY_NORMALIZED.update({
    graphql_type.lower(): entity_type
    for entity_type, graphql_type in GRAPHQL_ENTITY_TYPES.items()
})

_RELATIONSHIP_TYPE_BY_GRAPHQL = {
    "USES_MATERIAL": "uses_material",
    "OPERATES_AT_CONDITION": "operates_at_condition",
    "PRODUCES_OUTPUT": "produces_output",
    "DESCRIBED_IN": "described_in",
    "VALIDATED_BY": "validated_by",
    "CONTRADICTS": "contradicts",
}


def normalize_entity_type(value: str) -> EntityType:
    normalized = value.strip().lower()
    entity_type = _ENTITY_TYPE_BY_NORMALIZED.get(normalized)

    if not entity_type:
        raise ValueError(
            f"Unsupported entity type: {value}. "
            f"Allowed values: {', '.join(CANONICAL_ENTITY_TYPES)}",
        )

    return entity_type


def to_graphql_entity_type(value: str) -> str:
    return GRAPHQL_ENTITY_TYPES[normalize_entity_type(value)]


def normalize_relationship_type(value: str) -> RelationshipType:
    graphql_type = value.strip().upper()
    relationship_type = _RELATIONSHIP_TYPE_BY_GRAPHQL.get(graphql_type)

    if not relationship_type:
        relationship_type = value.strip().lower()

    if relationship_type not in CANONICAL_RELATIONSHIP_TYPES:
        raise ValueError(
            f"Unsupported relationship type: {value}. "
            f"Allowed values: {', '.join(CANONICAL_RELATIONSHIP_TYPES)}",
        )

    return relationship_type  # type: ignore[return-value]


@dataclass(frozen=True)
class EntityMatch:
    id: str
    type: EntityType
    label: str
    description: str | None = None
    score: float | None = None

    @classmethod
    def from_graphql(cls, data: dict[str, Any]) -> "EntityMatch":
        return cls(
            id=data["id"],
            type=normalize_entity_type(data["type"]),
            label=data["label"],
            description=data.get("description"),
            score=data.get("score"),
        )

    def to_tool_payload(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "type": self.type,
            "label": self.label,
            "description": self.description,
            "score": self.score,
            "graphNodeId": f"{self.type}:{self.id}",
        }


@dataclass(frozen=True)
class ExperimentSearchFilters:
    q: str | None = None
    material: str | None = None
    material_id: str | None = None
    process: str | None = None
    process_id: str | None = None
    equipment: str | None = None
    equipment_id: str | None = None
    property: str | None = None
    property_id: str | None = None
    publication: str | None = None
    publication_id: str | None = None
    expert: str | None = None
    expert_id: str | None = None
    facility: str | None = None
    facility_id: str | None = None
    effect_min: float | None = None
    effect_max: float | None = None
    year_from: int | None = None
    year_to: int | None = None
    confidence_min: float | None = None
    limit: int = 30

    def to_graphql_variables(self) -> dict[str, Any]:
        return {
            "q": self.q,
            "material": self.material,
            "materialId": self.material_id,
            "process": self.process,
            "processId": self.process_id,
            "equipment": self.equipment,
            "equipmentId": self.equipment_id,
            "property": self.property,
            "propertyId": self.property_id,
            "publication": self.publication,
            "publicationId": self.publication_id,
            "expert": self.expert,
            "expertId": self.expert_id,
            "facility": self.facility,
            "facilityId": self.facility_id,
            "effectMin": self.effect_min,
            "effectMax": self.effect_max,
            "yearFrom": self.year_from,
            "yearTo": self.year_to,
            "confidenceMin": self.confidence_min,
            "limit": self.limit,
        }


@dataclass(frozen=True)
class Experiment:
    id: str
    label: str
    title: str | None
    result: str | None
    conclusion: str | None
    value_before: float | None
    value_after: float | None
    unit: str | None
    effect_value: float | None
    effect_description: str | None
    year: int | None

    @classmethod
    def from_graphql(cls, data: dict[str, Any]) -> "Experiment":
        return cls(
            id=data["id"],
            label=data["label"],
            title=data.get("title"),
            result=data.get("result"),
            conclusion=data.get("conclusion"),
            value_before=data.get("valueBefore"),
            value_after=data.get("valueAfter"),
            unit=data.get("unit"),
            effect_value=data.get("effectValue"),
            effect_description=data.get("effectDescription"),
            year=data.get("year"),
        )

    def to_tool_payload(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "type": "Experiment",
            "label": self.title or self.label,
            "title": self.title or self.label,
            "result": self.result,
            "conclusion": self.conclusion,
            "valueBefore": self.value_before,
            "valueAfter": self.value_after,
            "unit": self.unit,
            "effectValue": self.effect_value,
            "effectDescription": self.effect_description,
            "year": self.year,
        }


@dataclass(frozen=True)
class SourceReference:
    id: str | None
    label: str | None
    url: str | None
    source_locator: str | None
    source_text: str | None

    @classmethod
    def from_graphql(cls, data: dict[str, Any]) -> "SourceReference":
        return cls(
            id=data.get("id"),
            label=data.get("label"),
            url=data.get("url"),
            source_locator=data.get("sourceLocator"),
            source_text=data.get("sourceText"),
        )

    def to_tool_payload(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "label": self.label,
            "url": self.url,
            "sourceLocator": self.source_locator,
            "sourceText": self.source_text,
        }


@dataclass(frozen=True)
class FindExperimentsResult:
    experiments: list[Experiment]
    sources: list[SourceReference]

    @classmethod
    def from_graphql(cls, data: dict[str, Any] | None) -> "FindExperimentsResult":
        if data is None:
            return cls(experiments=[], sources=[])

        return cls(
            experiments=[
                Experiment.from_graphql(item)
                for item in data.get("experiments", [])
            ],
            sources=[
                SourceReference.from_graphql(item)
                for item in data.get("sources", [])
            ],
        )

    def to_tool_payload(self) -> dict[str, Any]:
        return {
            "experiments": [
                experiment.to_tool_payload()
                for experiment in self.experiments
            ],
            "sources": [
                source.to_tool_payload()
                for source in self.sources
            ],
        }


@dataclass(frozen=True)
class GraphologyNodeAttributes:
    id: str
    type: EntityType
    label: str
    description: str | None = None
    highlighted: bool | None = None

    @classmethod
    def from_graphql(cls, data: dict[str, Any]) -> "GraphologyNodeAttributes":
        return cls(
            id=data["id"],
            type=normalize_entity_type(data["type"]),
            label=data["label"],
            description=data.get("description"),
            highlighted=data.get("highlighted"),
        )

    def to_tool_payload(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "type": self.type,
            "label": self.label,
            "description": self.description,
            "highlighted": self.highlighted,
        }


@dataclass(frozen=True)
class GraphologyNode:
    key: str
    attributes: GraphologyNodeAttributes

    @classmethod
    def from_graphql(cls, data: dict[str, Any]) -> "GraphologyNode":
        return cls(
            key=data["key"],
            attributes=GraphologyNodeAttributes.from_graphql(data["attributes"]),
        )

    def to_tool_payload(self) -> dict[str, Any]:
        return {
            "key": self.key,
            "attributes": self.attributes.to_tool_payload(),
        }


@dataclass(frozen=True)
class GraphologyEdgeAttributes:
    id: str
    type: RelationshipType
    label: RelationshipType
    confidence: float | None = None
    highlighted: bool | None = None

    @classmethod
    def from_graphql(cls, data: dict[str, Any]) -> "GraphologyEdgeAttributes":
        relationship_type = normalize_relationship_type(data["type"])

        return cls(
            id=data["id"],
            type=relationship_type,
            label=relationship_type,
            confidence=data.get("confidence"),
            highlighted=data.get("highlighted"),
        )

    def to_tool_payload(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "type": self.type,
            "label": self.label,
            "confidence": self.confidence,
            "highlighted": self.highlighted,
        }


@dataclass(frozen=True)
class GraphologyEdge:
    key: str
    source: str
    target: str
    attributes: GraphologyEdgeAttributes

    @classmethod
    def from_graphql(cls, data: dict[str, Any]) -> "GraphologyEdge":
        return cls(
            key=data["key"],
            source=data["source"],
            target=data["target"],
            attributes=GraphologyEdgeAttributes.from_graphql(data["attributes"]),
        )

    def to_tool_payload(self) -> dict[str, Any]:
        return {
            "key": self.key,
            "source": self.source,
            "target": self.target,
            "attributes": self.attributes.to_tool_payload(),
        }


def _graphology_edges_from_graphql(items: list[dict[str, Any]]) -> list[GraphologyEdge]:
    edges: list[GraphologyEdge] = []

    for item in items:
        try:
            edges.append(GraphologyEdge.from_graphql(item))
        except ValueError:
            continue

    return edges


@dataclass(frozen=True)
class EntityGraphPayload:
    entity: str | None
    nodes: list[GraphologyNode]
    edges: list[GraphologyEdge]
    highlighted_node_ids: list[str]
    highlighted_edge_ids: list[str]
    sources: list[SourceReference]

    @classmethod
    def from_graphql(cls, data: dict[str, Any] | None) -> "EntityGraphPayload":
        if data is None:
            return cls(
                entity=None,
                nodes=[],
                edges=[],
                highlighted_node_ids=[],
                highlighted_edge_ids=[],
                sources=[],
            )

        edges = _graphology_edges_from_graphql(data.get("edges", []))
        edge_keys = {edge.key for edge in edges}

        return cls(
            entity=data.get("entity"),
            nodes=[GraphologyNode.from_graphql(item) for item in data.get("nodes", [])],
            edges=edges,
            highlighted_node_ids=data.get("highlightedNodeIds", []),
            highlighted_edge_ids=[
                edge_id
                for edge_id in data.get("highlightedEdgeIds", [])
                if edge_id in edge_keys
            ],
            sources=[
                SourceReference.from_graphql(item)
                for item in data.get("sources", [])
            ],
        )

    def to_tool_payload(self) -> dict[str, Any]:
        return {
            "entity": self.entity,
            "nodes": [node.to_tool_payload() for node in self.nodes],
            "edges": [edge.to_tool_payload() for edge in self.edges],
            "highlightedNodeIds": self.highlighted_node_ids,
            "highlightedEdgeIds": self.highlighted_edge_ids,
            "sources": [source.to_tool_payload() for source in self.sources],
        }


@dataclass(frozen=True)
class GraphologyPayload:
    nodes: list[GraphologyNode]
    edges: list[GraphologyEdge]

    @classmethod
    def from_graphql(cls, data: dict[str, Any] | None) -> "GraphologyPayload":
        if data is None:
            return cls(nodes=[], edges=[])

        return cls(
            nodes=[GraphologyNode.from_graphql(item) for item in data.get("nodes", [])],
            edges=_graphology_edges_from_graphql(data.get("edges", [])),
        )

    def to_tool_payload(self) -> dict[str, Any]:
        return {
            "nodes": [node.to_tool_payload() for node in self.nodes],
            "edges": [edge.to_tool_payload() for edge in self.edges],
        }


@dataclass(frozen=True)
class SaveDocumentExtractionDraftResult:
    source_id: str | None
    created_entity_ids: list[str]
    reused_entity_ids: list[str]
    created_relation_ids: list[str]
    new_node_ids: list[str]
    new_relation_ids: list[str]


@dataclass(frozen=True)
class UploadFileResult:
    id: str
    bucket: str
    object_key: str
    size_bytes: int
    checksum: str | None
    uploaded_at: str | None

    @classmethod
    def from_graphql(cls, data: dict[str, Any]) -> "UploadFileResult":
        return cls(
            id=data["id"],
            bucket=data.get("bucket", ""),
            object_key=data.get("objectKey", ""),
            size_bytes=int(data.get("sizeBytes", 0)),
            checksum=data.get("checksum") or None,
            uploaded_at=data.get("uploadedAt") or None,
        )


@dataclass(frozen=True)
class SaveDocumentExtractionDraftResult:
    ingestion_id: str
    uploaded_file_id: str
    status: str
    summary: str
    extracted_entity_count: int
    extracted_relation_count: int
    matched_entity_count: int
    new_entity_candidate_count: int
    warning_count: int
    saved_at: str | None
    raw: dict[str, Any]

    @classmethod
    def from_graphql(
        cls, data: dict[str, Any] | None
    ) -> "SaveDocumentExtractionDraftResult":
        if not isinstance(data, dict):
            raise ValueError("saveDocumentExtractionDraft returned no payload")
        return cls(
            ingestion_id=data.get("ingestionId", ""),
            uploaded_file_id=data.get("uploadedFileId", ""),
            status=data.get("status", "draft_saved"),
            summary=data.get("summary", ""),
            extracted_entity_count=int(data.get("extractedEntityCount", 0)),
            extracted_relation_count=int(data.get("extractedRelationCount", 0)),
            matched_entity_count=int(data.get("matchedEntityCount", 0)),
            new_entity_candidate_count=int(data.get("newEntityCandidateCount", 0)),
            warning_count=int(data.get("warningCount", 0)),
            saved_at=data.get("savedAt") or None,
            raw=data,
        )
