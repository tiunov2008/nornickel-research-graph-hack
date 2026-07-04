"""High-level document entry points.

`load_pdf_chunks` and `load_docx_chunks` are the public surface used by the
orchestrator. Each returns `(chunks, warnings)` where warnings are non-fatal
issues surfaced at parse time (LOW_TEXT_PAGE / TABLE_PARSE_WARNING).
"""

from __future__ import annotations

from pathlib import Path

from ..common_types import DocumentType
from ..errors import UnsupportedDocumentTypeError
from ..pipeline.types import PipelineChunk, PipelineWarning
from .chunker import chunk_docx_sections, chunk_pdf
from .docx_loader import docx_table_warnings, load_docx_sections
from .pdf_loader import pdf_low_text_warnings


_PARSERS = {
    DocumentType.PDF: "pdf",
    DocumentType.DOCX: "docx",
}


def load_pdf_chunks(path: Path) -> tuple[list[PipelineChunk], list[PipelineWarning]]:
    pages = load_pdf_pages_for_warnings(path)
    chunks = chunk_pdf(path)
    warnings = pdf_low_text_warnings(pages)
    return chunks, warnings


def load_docx_chunks(path: Path) -> tuple[list[PipelineChunk], list[PipelineWarning]]:
    sections = load_docx_sections(path)
    chunks = chunk_docx_sections(sections)
    warnings = docx_table_warnings(sections)
    return chunks, warnings


def load_chunks(
    path: Path,
    document_type: DocumentType,
) -> tuple[list[PipelineChunk], list[PipelineWarning]]:
    if document_type == DocumentType.PDF:
        return load_pdf_chunks(path)
    if document_type == DocumentType.DOCX:
        return load_docx_chunks(path)
    raise UnsupportedDocumentTypeError(
        f"Unsupported document type: {document_type.value}",
    )


def load_pdf_pages_for_warnings(path: Path) -> list[tuple[int, str]]:
    # Re-export so callers don't need to know about the lower-level module.
    from .pdf_loader import load_pdf_pages  # local import to avoid cycles

    return load_pdf_pages(path)
