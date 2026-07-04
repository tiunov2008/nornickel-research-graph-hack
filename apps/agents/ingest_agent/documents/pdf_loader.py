"""PDF page-aware extractor.

Returns a list of (page_number, text) tuples so the chunker can carry the
mandatory `page` field in `PipelineChunk` (contracts/extraction-preview.md §4).

Emits `LOW_TEXT_PAGE` warnings for near-empty pages and a single
`PDF_PARSE_FAILED` if `pypdf` raises during extraction. Per spec 003 §9.1,
OCR is NOT enabled by default; the loader marks low-text pages instead of
crashing.
"""

from __future__ import annotations

from pathlib import Path

from pypdf import PdfReader

from ..errors import FileNotFoundError_, TextExtractionFailedError
from ..pipeline.types import PipelineWarning

# Pages with fewer characters than this trigger LOW_TEXT_PAGE / LOW_TEXT_PAGE_CRITICAL.
LOW_TEXT_PAGE_THRESHOLD = 200
CRITICAL_LOW_TEXT_THRESHOLD = 20


def load_pdf_pages(path: Path) -> list[tuple[int, str]]:
    """Read PDF as a list of `(page_number, text)` tuples.

    `page_number` is 1-indexed.
    Text extraction failure is wrapped in `TextExtractionFailedError`.
    """
    if not path.is_file():
        raise FileNotFoundError_(f"PDF not found: {path}")

    try:
        reader = PdfReader(str(path))
    except Exception as error:  # pragma: no cover — depends on PDF binary
        raise TextExtractionFailedError("Could not open PDF") from error

    pages: list[tuple[int, str]] = []
    try:
        for index, page in enumerate(reader.pages, start=1):
            text = (page.extract_text() or "").strip()
            pages.append((index, text))
    except Exception as error:
        raise TextExtractionFailedError("Could not extract text from PDF") from error

    return pages


def pdf_low_text_warnings(pages: list[tuple[int, str]]) -> list[PipelineWarning]:
    """Generate LOW_TEXT_PAGE warnings for pages with little extractable text.

    Severity is WARNING above LOW_TEXT_PAGE_THRESHOLD, CRITICAL below
    CRITICAL_LOW_TEXT_THRESHOLD (which is the case for scan-only pages without
    OCR — surfaced per spec 003 US2).
    """
    warnings: list[PipelineWarning] = []
    for page_number, text in pages:
        char_count = len(text)
        if char_count == 0:
            warnings.append(
                PipelineWarning(
                    code="LOW_TEXT_PAGE",
                    message=f"Page {page_number} has no extractable text",
                    severity="CRITICAL",
                    page=page_number,
                )
            )
            continue
        if char_count < LOW_TEXT_PAGE_THRESHOLD:
            severity = (
                "CRITICAL" if char_count < CRITICAL_LOW_TEXT_THRESHOLD else "WARNING"
            )
            warnings.append(
                PipelineWarning(
                    code="LOW_TEXT_PAGE",
                    message=(
                        f"Page {page_number} has only {char_count} characters "
                        "of text"
                    ),
                    severity=severity,
                    page=page_number,
                )
            )
    return warnings
