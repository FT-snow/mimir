from fastapi import APIRouter, HTTPException
from models import ChatRequest, ChatResponse
from services import cognee, openrouter
import logging

logger = logging.getLogger(__name__)
router = APIRouter(tags=["chat"])


def _extract_chunks_and_sources(results: list) -> tuple[list[str], list[str]]:
    seen = set()
    texts = []
    sources = []

    for ds_result in results:
        source_name = (
            ds_result.get("source")
            or ds_result.get("document_name")
            or ds_result.get("title")
            or ""
        )

        text_result = ds_result.get("text_result", [])
        chunks = ds_result.get("chunks", [])

        all_chunks = list(text_result) + [c.get("text", c) if isinstance(c, dict) else c for c in chunks]

        for chunk in all_chunks:
            chunk_str = str(chunk).strip()
            if chunk_str and chunk_str not in seen:
                seen.add(chunk_str)
                texts.append(chunk_str)
                sources.append(source_name)

    return texts, sources


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    context = None
    sources_list = None
    try:
        cognee_results = await cognee.search(request.message, top_k=3, search_type=request.searchType or "CHUNKS")
        logger.info(f"Cognee CHUNKS search returned {len(cognee_results) if cognee_results else 0} results")
        if cognee_results and len(cognee_results) > 0:
            logger.info(f"First result keys: {list(cognee_results[0].keys()) if isinstance(cognee_results[0], dict) else 'not a dict'}")

            texts, source_labels = _extract_chunks_and_sources(cognee_results)

            if texts:
                parts = []
                for i, (t, s) in enumerate(zip(texts[:5], source_labels[:5])):
                    if s:
                        parts.append(f"[Source: {s}]\n{t}")
                    else:
                        parts.append(t)
                context = "\n\n".join(parts)
                sources_list = list(dict.fromkeys(s for s in source_labels if s))[:5]
                logger.info(f"Found Cognee context ({len(context)} chars, {len(texts)} chunks) for chat query")
    except Exception as e:
        logger.error(f"Cognee search failed for chat: {e}")

    if context:
        answer = await openrouter.generate_answer(request.message, context)
    else:
        answer = "I couldn't find any research papers in your graph related to your question. Please add papers to your graph first using the Search page — click \"Add to Graph\" on any paper you're interested in, then ask me again."

    return ChatResponse(message=answer, sources=sources_list)
