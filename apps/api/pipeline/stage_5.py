import os
from typing import List
from dotenv import load_dotenv

load_dotenv()


async def store_in_graph(chunks: List[str], embeddings: List[List[float]], paper_id: str) -> str:
    return paper_id
