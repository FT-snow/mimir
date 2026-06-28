import os


async def validate_pdf(file_path: str) -> str:
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"File not found: {file_path}")

    if not file_path.lower().endswith(".pdf"):
        raise ValueError(f"Not a PDF file: {file_path}")

    file_size = os.path.getsize(file_path)
    max_size = 50 * 1024 * 1024
    if file_size > max_size:
        raise ValueError(f"File too large ({file_size} bytes). Max: {max_size} bytes")

    return file_path
