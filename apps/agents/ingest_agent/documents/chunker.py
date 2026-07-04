"""Chunker: split parsed document content into atomic chunks.

Chunks must carry `chunkIndex` always, and `page` (PDF) or `sectionTitle`
(DOCX) per contracts/extraction-preview.md §4. Chunks feed the LLM
extractor and serve as evidence locators.
"""

from __future__ import annotations

from pathlib import Path

from ..pipeline.types import PipelineChunk
from .docx_loader import DocumentSection
from .pdf_loader import load_pdf_pages


def chunk_pdf(path: Path, *, max_chars: int = 6000, overlap_chars: int = 500) -> list[PipelineChunk]:
    """Read PDF page-by-page and chunk each page independently.

    Page-level `page` is mandatory (contracts §4). Adjacent pages never bleed
    into one chunk because evidence `page` must remain accurate.
    """
    if max_chars <= 0:
        raise ValueError("max_chars must be greater than 0")
    if overlap_chars < 0:
        raise ValueError("overlap_chars must be greater than or equal to 0")
    if overlap_chars >= max_chars:
        raise ValueError("overlap_chars must be less than max_chars")

    pages = load_pdf_pages(path)

    chunks: list[PipelineChunk] = []
    next_index = 1

    for page_number, text in pages:
        if not text:
            continue

        local_index = 0
        start = 0
        while start < len(text):
            end = min(start + max_chars, len(text))
            slice_ = text[start:end].strip()
            if slice_:
                local_index += 1
                chunks.append(
                    PipelineChunk(
                        text=slice_,
                        page=page_number,
                        section_title=None,
                        chunk_index=next_index,
                        locator=f"page:{page_number}",
                    )
                )
                next_index += 1
            if end >= len(text):
                break
            start = end - overlap_chars if end - overlap_chars > 0 else end
        # The local_index counter above is informational; chunk_index remains
        # global so evidence `chunkIndex` values are monotonic across the doc.

    return chunks


def chunk_docx_sections(sections: list[DocumentSection], *, max_chars: int = 6000) -> list[PipelineChunk]:
    """Chunk a list of DOCX sections into `PipelineChunk` items.

    Each section becomes (potentially) multiple chunks; section_title is
    preserved per chunk. No overlap is applied across sections because section
    boundaries already mark natural split points.
    """
    if max_chars <= 0:
        raise ValueError("max_chars must be greater than 0")

    chunks: list[PipelineChunk] = []
    next_index = 1

    for section in sections:
        text = section.text.strip()
        if not text:
            continue

        if section.kind == "table":
            chunks.append(
                PipelineChunk(
                    text=text,
                    page=None,
                    section_title=section.section_title,
                    chunk_index=next_index,
                    locator=f"table:{section.section_title or 'untitled'}",
                )
            )
            next_index += 1
            continue

        start = 0
        while start < len(text):
            end = min(start + max_chars, len(text))
            slice_ = text[start:end].strip()
            if slice_:
                chunks.append(
                    PipelineChunk(
                        text=slice_,
                        page=None,
                        section_title=section.section_title,
                        chunk_index=next_index,
                        locator=f"section:{section.section_title or 'untitled'}",
                    )
                )
                next_index += 1
            if end >= len(text):
                break
            start = end

    return chunks
