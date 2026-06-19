import os

MAX_EXTRACT_CHARS = 8000
MAX_FILE_BYTES = 5 * 1024 * 1024

TEXT_EXTENSIONS = {
    ".txt",
    ".md",
    ".json",
    ".py",
    ".js",
    ".jsx",
    ".ts",
    ".tsx",
    ".java",
    ".cpp",
    ".c",
    ".h",
    ".html",
    ".css",
    ".csv",
    ".xml",
    ".yaml",
    ".yml",
    ".rst",
}


def validate_file(filename: str, size: int) -> None:
    if size > MAX_FILE_BYTES:
        raise ValueError(f"File too large. Max size is {MAX_FILE_BYTES // (1024 * 1024)} MB.")
    if not filename or filename.strip() == "":
        raise ValueError("Filename is required.")


def extract_text_preview(filename: str, data: bytes) -> str:
    ext = os.path.splitext(filename)[1].lower()
    if ext in TEXT_EXTENSIONS:
        text = data.decode("utf-8", errors="replace").strip()
        if len(text) > MAX_EXTRACT_CHARS:
            return text[:MAX_EXTRACT_CHARS] + "\n\n…(truncated)"
        return text or "(empty text file)"
    if ext == ".pdf":
        return (
            f"PDF file `{filename}` uploaded ({len(data)} bytes). "
            "Text extraction is not enabled yet — ask me what you want from this document."
        )
    return (
        f"File `{filename}` uploaded ({len(data)} bytes, type `{ext or 'unknown'}`). "
        "Describe what you need help with regarding this file."
    )
