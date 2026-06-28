from typing import List


async def chunk_text(text: str, chunk_size: int = 1000) -> List[str]:
    overlap = chunk_size // 10
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start += chunk_size - overlap
    return chunks
