"""DOCX section-aware extractor.

Returns a list of `DocumentSection` items. Each section is either a heading
followed by body paragraphs (paragraphs_section) or a table (table_section).
Section structure is preserved so the chunker can populate `section_title`
(contracts/extraction-preview.md §4) and so tables emit a
`TABLE_PARSE_WARNING` when partial cells are encountered (spec 003 US2).
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path

from docx import Document
from docx.document import Document as _DocxDocument

from ..errors import FileNotFoundError_, TextExtractionFailedError
from ..pipeline.types import PipelineWarning


HeadingRegex = re.compile(r"^(?:H[1-6]|Heading\s*\d+|Заголовок\s*\d+)\b", re.IGNORECASE)


@dataclass(frozen=True)
class DocumentSection:
    """One section of a parsed DOCX — paragraphs under a heading, or a table."""

    section_title: str | None
    kind: str  # "paragraphs" | "table"
    text: str
    partial: bool = False  # True for partially-extracted tables


def load_docx_sections(path: Path) -> list[DocumentSection]:
    """Walk `Document.paragraphs` and `Document.tables` in document order.

    `python-docx` exposes paragraphs and tables separately; we iterate the
    document body to recover their relative order so headings stay attached
    to the paragraphs that follow them.
    """
    if not path.is_file():
        raise FileNotFoundError_(f"DOCX not found: {path}")

    try:
        document: _DocxDocument = Document(str(path))
    except Exception as error:
        raise TextExtractionFailedError("Could not open DOCX") from error

    try:
        sections = _walk_body(document)
    except Exception as error:
        raise TextExtractionFailedError("Could not extract body from DOCX") from error

    if not sections:
        raise TextExtractionFailedError("DOCX contains no paragraphs or tables")

    return sections


def docx_table_warnings(sections: list[DocumentSection]) -> list[PipelineWarning]:
    """TABLE_PARSE_WARNING when a section was parsed partially."""
    warnings: list[PipelineWarning] = []
    for index, section in enumerate(sections, start=1):
        if section.kind != "table":
            continue
        if section.partial:
            warnings.append(
                PipelineWarning(
                    code="TABLE_PARSE_WARNING",
                    message=(
                        f"DOCX table section #${index} "
                        "(${section.section_title or 'untitled'}) was parsed "
                        "with partial cell coverage"
                    ).replace(
                        "${index}",
                        str(index),
                    ).replace(
                        "${section.section_title or 'untitled'}",
                        section.section_title or "untitled",
                    ),
                    severity="WARNING",
                    chunk_index=index,
                )
            )
    return warnings


def _walk_body(document: _DocxDocument) -> list[DocumentSection]:
    """Iterate `document.element.body` children in order to build sections."""
    sections: list[DocumentSection] = []
    current_title: str | None = None
    current_paragraphs: list[str] = []

    # python-docx exposes paragraphs in document order; we treat tables as
    # implicit breaks to a new section.
    body = document.element.body

    paragraph_index = 0
    table_index = 0

    for child in body.iterchildren():
        tag = child.tag.rsplit("}", 1)[-1]

        if tag == "p":
            text = str(document.paragraphs[paragraph_index].text or "").strip()
            paragraph_index += 1

            if not text:
                continue

            if HeadingRegex.match(text) or _is_potential_heading(text):
                # Commit the previous section
                if current_paragraphs:
                    sections.append(
                        DocumentSection(
                            section_title=current_title,
                            kind="paragraphs",
                            text="\n\n".join(current_paragraphs).strip(),
                        )
                    )
                    current_paragraphs = []
                current_title = text
            else:
                current_paragraphs.append(text)

        elif tag == "tbl":
            # Close the running paragraph section first
            if current_paragraphs:
                sections.append(
                    DocumentSection(
                        section_title=current_title,
                        kind="paragraphs",
                        text="\n\n".join(current_paragraphs).strip(),
                    )
                )
                current_paragraphs = []

            table = document.tables[table_index]
            table_index += 1
            rendered = _render_table(table)
            sections.append(
                DocumentSection(
                    section_title=current_title,
                    kind="table",
                    text=rendered.text,
                    partial=rendered.partial,
                )
            )
            # Tables break the section
            current_title = None

    # Trailing paragraph section
    if current_paragraphs:
        sections.append(
            DocumentSection(
                section_title=current_title,
                kind="paragraphs",
                text="\n\n".join(current_paragraphs).strip(),
            )
        )

    return sections


def _is_potential_heading(text: str) -> bool:
    """Heuristic: short uppercase or title-looking lines are headings.

    python-docx does not expose heading level metadata reliably for arbitrary
    templates; combine explicit `Heading` style names with this short-text
    heuristic.
    """
    if len(text) > 120:
        return False
    if text.endswith("."):
        return False
    words = text.split()
    if not words:
        return False
    upper_count = sum(1 for word in words if word[:1].isupper() or word.isdigit())
    return upper_count / len(words) >= 0.6


@dataclass(frozen=True)
class _RenderedTable:
    text: str
    partial: bool


def _render_table(table) -> _RenderedTable:
    """Render a `python-docx` table to pipe-separated rows.

    Marks itself partial when at least one row has empty cells; this lets the
    downstream loader emit a `TABLE_PARSE_WARNING` while still feeding whatever
    cells were parsed into extraction.
    """
    rows: list[str] = []
    expected_cols = 0
    partial = False

    for row in table.rows:
        cells = [cell.text.strip() for cell in row.cells]
        if not any(cells):
            continue

        if expected_cols and len(cells) < expected_cols:
            partial = True

        expected_cols = max(expected_cols, len(cells))
        rows.append(" | ".join(cells))

    if not rows:
        return _RenderedTable(text="", partial=False)

    return _RenderedTable(
        text="\n".join(rows),
        partial=partial or not rows,
    )
