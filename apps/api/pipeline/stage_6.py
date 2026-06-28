import os
from typing import List
import httpx
from dotenv import load_dotenv

load_dotenv()

COGNEE_API_URL = os.getenv("COGNEE_API_URL")
COGNEE_API_KEY = os.getenv("COGNEE_API_KEY")


async def index_in_cognee(paper_id: str, chunks: List[str]) -> str:
    if not COGNEE_API_KEY or not COGNEE_API_URL:
        raise RuntimeError("Cognee API credentials not configured")

    async with httpx.AsyncClient() as client:
        resp = await client.post(
            f"{COGNEE_API_URL}/ingest",
            json={"document_id": paper_id, "texts": chunks},
            headers={"Authorization": f"Bearer {COGNEE_API_KEY}"},
        )
        resp.raise_for_status()
    return paper_id
