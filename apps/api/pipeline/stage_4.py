import os
from typing import List
import httpx
from dotenv import load_dotenv

load_dotenv()

COGNEE_API_URL = os.getenv("COGNEE_API_URL")
COGNEE_API_KEY = os.getenv("COGNEE_API_KEY")


async def generate_embeddings(chunks: List[str]) -> List[List[float]]:
    if COGNEE_API_KEY and COGNEE_API_URL:
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                f"{COGNEE_API_URL}/embeddings",
                json={"texts": chunks},
                headers={"Authorization": f"Bearer {COGNEE_API_KEY}"},
            )
            resp.raise_for_status()
            return resp.json()["embeddings"]

    try:
        from sentence_transformers import SentenceTransformer
        model = SentenceTransformer("all-MiniLM-L6-v2")
        embeddings = model.encode(chunks).tolist()
        return embeddings
    except ImportError:
        raise RuntimeError("No embedding backend available (Cognee or sentence-transformers)")
