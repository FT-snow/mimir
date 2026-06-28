from fastapi import APIRouter, HTTPException
from models import SummaryRequest, SummaryResponse
from services.openrouter import generate_summary
import logging

logger = logging.getLogger(__name__)
router = APIRouter(tags=["summary"])


@router.post("/summary", response_model=SummaryResponse)
async def summary(request: SummaryRequest):
    try:
        result = await generate_summary(
            title=request.title,
            abstract=request.abstract,
            authors=request.authors,
        )
        return SummaryResponse(summary=result)
    except Exception as e:
        logger.error(f"Failed to generate summary: {e}")
        raise HTTPException(status_code=500, detail="Failed to generate summary")
