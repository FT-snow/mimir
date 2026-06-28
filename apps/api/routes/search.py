import logging
from fastapi import APIRouter, Query
from models import SearchResponse
from services.semantic_scholar import search_papers as ss_search_papers

logger = logging.getLogger(__name__)
router = APIRouter(tags=["search"])


@router.get("/search", response_model=SearchResponse)
async def search_papers(
    q: str = Query("", description="Search query"),
    page: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
):
    if not q:
        return SearchResponse(results=[], total=0)

    return await ss_search_papers(q, page, limit)
