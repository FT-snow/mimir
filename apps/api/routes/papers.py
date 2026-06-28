import logging
import re
from fastapi import APIRouter, HTTPException
from models import PaperContentResponse, PaperSection, PaperCitation
from services.semantic_scholar import FALLBACK_PAPERS
from services import arxiv_content

logger = logging.getLogger(__name__)
router = APIRouter(tags=["papers"])

FALLBACK_BY_ID: dict[str, dict] = {}
try:
    from services.semantic_scholar import ALL_FALLBACK
    for p in ALL_FALLBACK:
        FALLBACK_BY_ID[p.id] = {
            "id": p.id,
            "title": p.title,
            "authors": p.authors,
            "year": p.year,
            "abstract": p.abstract,
            "field": p.field,
            "citationCount": p.citationCount,
            "doi": p.doi,
        }
except ImportError:
    for p in FALLBACK_PAPERS:
        FALLBACK_BY_ID[p.id] = {
            "id": p.id,
            "title": p.title,
            "authors": p.authors,
            "year": p.year,
            "abstract": p.abstract,
            "field": p.field,
            "citationCount": p.citationCount,
            "doi": p.doi,
        }


def _is_arxiv_id(pid: str) -> bool:
    """Check if paper ID looks like an arXiv ID (numeric with dots or yymm.nnnnn)."""
    return bool(re.match(r'^\d{4}\.\d{4,5}(v\d+)?$', pid)) or bool(re.match(r'^fb-', pid))


def _arxiv_url(pid: str) -> str | None:
    if pid.startswith("fb-"):
        return None
    return f"https://arxiv.org/abs/{pid}"


def _pdf_url(pid: str) -> str | None:
    if pid.startswith("fb-"):
        return None
    return f"https://arxiv.org/pdf/{pid}.pdf"


def _build_response(paper: dict, sections: list[dict] = None, citations: list[dict] = None) -> dict:
    """Build a PaperContentResponse-compatible dict from paper data and optional content."""
    result = dict(paper)
    result["sections"] = sections or []
    result["citations"] = citations or []
    result["contentSource"] = "full" if sections else "abstract"
    result["arxivUrl"] = _arxiv_url(paper.get("id", ""))
    result["pdfUrl"] = _pdf_url(paper.get("id", ""))

    if not result["sections"] and paper.get("abstract"):
        result["sections"] = [PaperSection(heading="Abstract", body=paper["abstract"])]

    return result


@router.get("/papers/{paper_id}", response_model=PaperContentResponse)
async def get_paper(paper_id: str):
    """Get paper metadata and full content if available."""

    paper = FALLBACK_BY_ID.get(paper_id)

    if not paper and _is_arxiv_id(paper_id) and not paper_id.startswith("fb-"):
        try:
            import httpx
            ARXIV_URL = "https://export.arxiv.org/api/query"
            async with httpx.AsyncClient() as client:
                resp = await client.get(f"{ARXIV_URL}?id_list={paper_id}")
                if resp.status_code == 200:
                    text = resp.text

                    title_match = re.search(r'<title>(.*?)</title>', text)
                    abstract_match = re.search(r'<abstract>(.*?)</abstract>', text)
                    author_matches = re.findall(r'<author>.*?<name>(.*?)</name>.*?</author>', text, re.DOTALL)

                    title = title_match.group(1).strip() if title_match else "Unknown"
                    abstract = re.sub(r'\s+', ' ', abstract_match.group(1).strip()) if abstract_match else ""
                    authors = [re.sub(r'\s+', ' ', a.strip()) for a in author_matches] if author_matches else []

                    paper = {
                        "id": paper_id,
                        "title": title,
                        "authors": authors,
                        "year": 2024,
                        "abstract": abstract,
                        "field": "Unknown",
                        "citationCount": 0,
                        "doi": None,
                    }
        except Exception as e:
            logger.warning(f"arXiv fetch failed for {paper_id}: {e}")

    if not paper:
        raise HTTPException(status_code=404, detail="Paper not found")

    sections = None
    citations = None
    if not paper_id.startswith("fb-"):
        try:
            content = await arxiv_content.fetch_paper_content(paper_id)
            if content:
                sections = content.get("sections", [])
                citations = content.get("citations", [])
        except Exception as e:
            logger.warning(f"Content fetch failed for {paper_id}: {e}")

    return _build_response(paper, sections, citations)


@router.post("/papers/{paper_id}/refresh")
async def refresh_paper_content(paper_id: str):
    """Force refresh paper content from arXiv."""
    if paper_id.startswith("fb-"):
        raise HTTPException(status_code=400, detail="Cannot refresh fallback papers")

    try:
        content = await arxiv_content.fetch_paper_content(paper_id)
        if content:
            return {"status": "refreshed", "sections": len(content.get("sections", [])), "citations": len(content.get("citations", []))}
        return {"status": "unavailable", "sections": 0, "citations": 0}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Refresh failed: {e}")
