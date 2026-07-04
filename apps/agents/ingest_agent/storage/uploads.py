from pathlib import Path
from uuid import uuid4

from werkzeug.datastructures import FileStorage
from werkzeug.utils import secure_filename

from apps.agents.ingest_agent.errors import UnsupportedFileTypeError
from apps.agents.ingest_agent.common_types import DocumentType


ALLOWED_EXTENSIONS = {
    DocumentType.PDF.value,
    DocumentType.DOCX.value,
}


def get_file_extension(filename: str) -> str:
    return Path(filename).suffix.lower().lstrip(".")


def validate_upload_file(file: FileStorage) -> DocumentType:
    if not file.filename:
        raise UnsupportedFileTypeError("File name is required")

    extension = get_file_extension(file.filename)

    if extension not in ALLOWED_EXTENSIONS:
        raise UnsupportedFileTypeError("Only PDF and DOCX files are supported")

    return DocumentType(extension)


def save_upload_file(file: FileStorage, upload_dir: str) -> tuple[Path, DocumentType]:
    document_type = validate_upload_file(file)

    upload_path = Path(upload_dir)
    upload_path.mkdir(parents=True, exist_ok=True)

    original_name = secure_filename(file.filename or "document")
    saved_name = f"{uuid4().hex}_{original_name}"
    saved_path = upload_path / saved_name

    file.save(saved_path)

    return saved_path, document_type