import os
import httpx
from dotenv import load_dotenv

load_dotenv()

CONVEX_DEPLOY_KEY = os.getenv("CONVEX_DEPLOY_KEY", "")


async def update_status(paper_id: str, status: str) -> str:
    if CONVEX_DEPLOY_KEY:
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                "https://silent-bat-567.convex.cloud/api/actions",
                json={
                    "path": "papers:updateStatus",
                    "args": {"id": paper_id, "status": status},
                },
                headers={"Authorization": f"Convex {CONVEX_DEPLOY_KEY}"},
            )
            resp.raise_for_status()

    return paper_id
