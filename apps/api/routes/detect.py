import json
import logging
from fastapi import APIRouter, HTTPException
from models import DetectRequest, DetectContradictionsResponse, DetectGapsResponse, ContradictionResult
from services import cognee
from services.semantic_scholar import FALLBACK_PAPERS
import httpx
import os

logger = logging.getLogger(__name__)
router = APIRouter(tags=["detect"])

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "")
OPENROUTER_BASE_URL = os.getenv("OPENROUTER_BASE_URL", "https://openrouter.ai/api/v1")
OPENROUTER_MODEL = os.getenv("OPENROUTER_MODEL", "openai/gpt-oss-120b")

DEFAULT_DATASET_ID = "ef446883-7ed2-5f27-9a25-cb9996875a36"


async def _call_llm(system_prompt: str, user_prompt: str) -> str:
    async with httpx.AsyncClient(timeout=httpx.Timeout(120.0)) as client:
        resp = await client.post(
            f"{OPENROUTER_BASE_URL}/chat/completions",
            json={
                "model": OPENROUTER_MODEL,
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
                "max_tokens": 2048,
            },
            headers={
                "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                "Content-Type": "application/json",
            },
        )
        if resp.status_code != 200:
            logger.error(f"OpenRouter error: {resp.text[:500]}")
        resp.raise_for_status()
        data = resp.json()
        return data["choices"][0]["message"]["content"]


def _extract_cognee_text(results: list) -> str:
    seen = set()
    texts = []
    for ds_result in results:
        text_result = ds_result.get("text_result", [])
        chunks = ds_result.get("chunks", [])
        all_chunks = list(text_result) + [c.get("text", c) if isinstance(c, dict) else c for c in chunks]
        for chunk in all_chunks:
            chunk_str = str(chunk).strip()
            if chunk_str and chunk_str not in seen:
                seen.add(chunk_str)
                texts.append(chunk_str)
    return "\n\n".join(texts[:10]) if texts else ""


async def _get_context(notebook_content: str) -> str:
    context = ""
    try:
        cognee_results = await cognee.search(notebook_content, top_k=10, search_type="CHUNKS")
        if cognee_results:
            context = _extract_cognee_text(cognee_results)
            if context:
                return context
    except Exception as e:
        logger.warning(f"Cognee search unavailable: {e}")

    try:
        graph_data = await cognee.get_graph(DEFAULT_DATASET_ID)
        raw_nodes = graph_data.get("nodes", [])
        if raw_nodes:
            labels = []
            for n in raw_nodes:
                label = n.get("label", "") or n.get("properties", {}).get("name", "")
                ntype = n.get("type", "")
                if label and ntype:
                    labels.append(f"[{ntype}] {label}")
            if labels:
                return "Knowledge Graph Entities:\n" + "\n".join(labels[:30])
    except Exception as e:
        logger.warning(f"Cognee graph unavailable: {e}")

    abstracts = []
    for p in FALLBACK_PAPERS[:20]:
        if p.abstract:
            abstracts.append(f"{p.title}: {p.abstract[:200]}")
    if abstracts:
        return "Reference Papers:\n" + "\n\n".join(abstracts)

    return ""


def _clean_json(raw: str) -> str:
    cleaned = raw.strip()
    if cleaned.startswith("```"):
        cleaned = cleaned.split("\n", 1)[1] if "\n" in cleaned else cleaned
        cleaned = cleaned.rsplit("```", 1)[0] if "```" in cleaned else cleaned
    return cleaned.strip()


@router.post("/detect/contradictions", response_model=DetectContradictionsResponse)
async def detect_contradictions(request: DetectRequest):
    context = await _get_context(request.notebookContent)

    if not context:
        return DetectContradictionsResponse(
            contradictions=[],
            message="No papers in your knowledge graph yet. Add papers from the Search page first."
        )

    system_prompt = "You are a research analyst. Given notebook content and retrieved paper chunks, identify any claims that directly contradict each other, explain why they conflict, and cite which source each claim came from. Return ONLY valid JSON."

    user_prompt = f"""Analyze this notebook content for contradictions against the retrieved paper chunks.

Notebook Content:
{request.notebookContent[:4000]}

Retrieved Paper Chunks:
{context[:8000]}

Return a JSON array of objects. Each object must have these fields:
- "claim": the claim made in the notebook that conflicts with a paper
- "contradiction": explanation of why/how they conflict
- "source": the paper source that contradicts the claim

If no contradictions found, return an empty array []."""

    try:
        raw = await _call_llm(system_prompt, user_prompt)
        cleaned = _clean_json(raw)
        contradictions = json.loads(cleaned)
        if not isinstance(contradictions, list):
            contradictions = []
        return DetectContradictionsResponse(contradictions=[ContradictionResult(**c) for c in contradictions])
    except (json.JSONDecodeError, Exception) as e:
        logger.error(f"Failed to parse contradictions: {e}")
        return DetectContradictionsResponse(contradictions=[], message="Could not analyze contradictions. Try again.")


@router.post("/detect/gaps", response_model=DetectGapsResponse)
async def detect_gaps(request: DetectRequest):
    context = await _get_context(request.notebookContent)

    if not context:
        return DetectGapsResponse(
            gaps=[],
            message="No papers in your knowledge graph yet. Add papers from the Search page first."
        )

    system_prompt = "You are a research analyst. Given concept nodes from a knowledge graph and notebook content, identify concept combinations that are heavily referenced but have no paper directly addressing them. Return ONLY valid JSON."

    user_prompt = f"""Given these concept nodes from the knowledge graph and this notebook content, identify concept combinations that are heavily referenced but have no paper directly addressing them.

Notebook Content:
{request.notebookContent[:4000]}

Retrieved Knowledge Graph Context:
{context[:8000]}

Return 5 unexplored research directions as a JSON array of short phrase strings. Each phrase should be concise (3-7 words)."""

    try:
        raw = await _call_llm(system_prompt, user_prompt)
        cleaned = _clean_json(raw)
        gaps = json.loads(cleaned)
        if not isinstance(gaps, list):
            gaps = []
        return DetectGapsResponse(gaps=gaps[:5])
    except (json.JSONDecodeError, Exception) as e:
        logger.error(f"Failed to parse gaps: {e}")
        return DetectGapsResponse(gaps=[], message="Could not identify research gaps. Try again.")
