import os
import httpx
import logging
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

COGNEE_API_URL = os.getenv("COGNEE_API_URL", "").rstrip("/")
COGNEE_API_KEY = os.getenv("COGNEE_API_KEY", "")

async def create_dataset(name: str) -> dict:
    async with httpx.AsyncClient() as client:
        resp = await client.post(
            f"{COGNEE_API_URL}/api/v1/datasets/",
            json={"name": name},
            headers={"X-Api-Key": COGNEE_API_KEY},
        )
        if resp.status_code == 307:
            resp = await client.post(
                resp.headers.get("location", ""),
                json={"name": name},
                headers={"X-Api-Key": COGNEE_API_KEY},
            )
        resp.raise_for_status()
        return resp.json()

async def add_text(texts: list[str], dataset_name: str = "research_papers") -> dict:
    async with httpx.AsyncClient() as client:
        resp = await client.post(
            f"{COGNEE_API_URL}/api/v1/add_text",
            json={"textData": texts, "datasetName": dataset_name},
            headers={"X-Api-Key": COGNEE_API_KEY},
        )
        resp.raise_for_status()
        return resp.json()

async def search(query: str, dataset_name: str = "research_papers", top_k: int = 5, search_type: str = "CHUNKS") -> dict:
    async with httpx.AsyncClient() as client:
        resp = await client.post(
            f"{COGNEE_API_URL}/api/v1/search",
            json={"query": query, "searchType": search_type, "datasetName": dataset_name, "topK": top_k, "verbose": True},
            headers={"X-Api-Key": COGNEE_API_KEY, "Content-Type": "application/json"},
        )
        resp.raise_for_status()
        return resp.json()

async def get_graph(dataset_id: str) -> dict:
    async with httpx.AsyncClient() as client:
        resp = await client.get(
            f"{COGNEE_API_URL}/api/v1/datasets/{dataset_id}/graph",
            headers={"X-Api-Key": COGNEE_API_KEY},
        )
        resp.raise_for_status()
        return resp.json()
