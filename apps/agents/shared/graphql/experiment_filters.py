from __future__ import annotations

from .types import ExperimentSearchFilters


ALLOWED_EXPERIMENT_FILTER_TYPES = {
    "q",
    "material",
    "materialId",
    "process",
    "processId",
    "equipment",
    "equipmentId",
    "property",
    "propertyId",
    "publication",
    "publicationId",
    "expert",
    "expertId",
    "facility",
    "facilityId",
    "effectMin",
    "effectMax",
    "yearFrom",
    "yearTo",
    "confidenceMin",
}

_FILTER_TO_FIELD = {
    "q": "q",
    "material": "material",
    "materialId": "material_id",
    "process": "process",
    "processId": "process_id",
    "equipment": "equipment",
    "equipmentId": "equipment_id",
    "property": "property",
    "propertyId": "property_id",
    "publication": "publication",
    "publicationId": "publication_id",
    "expert": "expert",
    "expertId": "expert_id",
    "facility": "facility",
    "facilityId": "facility_id",
    "effectMin": "effect_min",
    "effectMax": "effect_max",
    "yearFrom": "year_from",
    "yearTo": "year_to",
    "confidenceMin": "confidence_min",
}

_FLOAT_FILTERS = {"effectMin", "effectMax", "confidenceMin"}
_INTEGER_FILTERS = {"yearFrom", "yearTo"}


def build_experiment_search_filters(
    filter_type: str,
    filter_value: str,
    *,
    limit: int = 30,
) -> ExperimentSearchFilters:
    normalized_type = filter_type.strip()
    normalized_value = filter_value.strip()

    if normalized_type not in ALLOWED_EXPERIMENT_FILTER_TYPES:
        raise ValueError(f"Unsupported filterType: {normalized_type}")

    if not normalized_value:
        raise ValueError("filterValue is required")

    parsed_value = _parse_experiment_filter_value(
        normalized_type,
        normalized_value,
    )
    field_name = _FILTER_TO_FIELD[normalized_type]

    return ExperimentSearchFilters(
        **{
            field_name: parsed_value,
            "limit": limit,
        }
    )


def _parse_experiment_filter_value(
    filter_type: str,
    filter_value: str,
) -> str | int | float:
    if filter_type in _FLOAT_FILTERS:
        return _parse_float(filter_value, filter_type)

    if filter_type in _INTEGER_FILTERS:
        return _parse_integer(filter_value, filter_type)

    return filter_value


def _parse_float(value: str, filter_type: str) -> float:
    try:
        return float(value)
    except ValueError as exc:
        raise ValueError(f"{filter_type} must be a number") from exc


def _parse_integer(value: str, filter_type: str) -> int:
    try:
        parsed = int(value)
    except ValueError as exc:
        raise ValueError(f"{filter_type} must be an integer") from exc

    return parsed
