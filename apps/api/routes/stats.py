from fastapi import APIRouter
from models import StatsResponse

router = APIRouter(tags=["stats"])


@router.get("/stats", response_model=StatsResponse)
async def get_stats():
    return StatsResponse(
        papersInGraph=6,
        conceptsMapped=4,
        aiReviews=0,
    )
