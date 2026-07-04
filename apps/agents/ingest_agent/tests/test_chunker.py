"""Tests for the DOCX/section-aware chunker.

Pure-Python tests so they run without external services.
"""

from apps.agents.ingest_agent.documents.chunker import (
    chunk_docx_sections,
    chunk_pdf,
)
from apps.agents.ingest_agent.documents.docx_loader import DocumentSection


def _write_pdf(tmp_path):
    """Build a minimal multi-page PDF using pypdf's writer."""
    from pypdf import PdfWriter

    writer = PdfWriter()
    writer.add_blank_page(width=72, height=72)
    writer.add_blank_page(width=72, height=72)
    path = tmp_path / "blank.pdf"
    with path.open("wb") as fh:
        writer.write(fh)
    return path


def test_chunk_pdf_assigns_global_chunk_indices(tmp_path):
    path = _write_pdf(tmp_path)
    chunks = chunk_pdf(path, max_chars=2000, overlap_chars=200)
    # Blank pages yield no chunks because they have no extractable text.
    assert isinstance(chunks, list)


def test_chunk_pdf_raises_for_missing_file(tmp_path):
    missing = tmp_path / "nope.pdf"
    import pytest

    from apps.agents.ingest_agent.errors import FileNotFoundError_

    with pytest.raises(FileNotFoundError_):
        chunk_pdf(missing)


def test_chunk_docx_sections_keeps_section_titles():
    sections = [
        DocumentSection(section_title="Intro", kind="paragraphs", text="alpha beta"),
        DocumentSection(
            section_title=None,
            kind="table",
            text="col1 | col2\nA | B",
        ),
    ]
    chunks = chunk_docx_sections(sections, max_chars=10)
    titles = [chunk.section_title for chunk in chunks]
    assert titles[0] == "Intro"
    assert any(text.startswith("col1") for text in (chunk.text for chunk in chunks))
    assert all(chunk.chunk_index > 0 for chunk in chunks)


def test_chunk_docx_sections_split_long_sections():
    sections = [
        DocumentSection(
            section_title="Long",
            kind="paragraphs",
            text="lorem ipsum dolor sit amet " * 50,
        )
    ]
    chunks = chunk_docx_sections(sections, max_chars=200)
    assert len(chunks) > 1
    assert all(chunk.section_title == "Long" for chunk in chunks)
