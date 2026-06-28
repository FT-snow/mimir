from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services import cognee
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/seed", tags=["seed"])


class SeedPaperRequest(BaseModel):
    title: str
    abstract: str = ""
    authors: list[str] = []
    year: int = 0
    citationCount: int = 0


class SeedPaperResponse(BaseModel):
    status: str
    dataset_name: str
    paper_title: str


@router.post("/cognee", response_model=SeedPaperResponse)
async def seed_paper(request: SeedPaperRequest):
    try:
        text_content = (
            f"{request.title}. Authors: {', '.join(request.authors)}. "
            f"Year: {request.year}. Citations: {request.citationCount}. "
            f"Abstract: {request.abstract}"
        )
        result = await cognee.add_text([text_content])
        return SeedPaperResponse(
            status="ingested",
            dataset_name="research_papers",
            paper_title=request.title,
        )
    except Exception as e:
        logger.error(f"Failed to seed paper into Cognee: {e}")
        raise HTTPException(status_code=500, detail=str(e))
