import os
import httpx
import logging
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "")
OPENROUTER_MODEL = os.getenv("OPENROUTER_MODEL", "deepseek/deepseek-chat")
OPENROUTER_BASE_URL = os.getenv("OPENROUTER_BASE_URL", "https://openrouter.ai/api/v1")


SUMMARY_SYSTEM_PROMPT = "You are a research assistant that writes concise, insightful AI summaries of academic papers. Output markdown-formatted summaries covering: key contributions, methodology, results, significance. Keep summaries under 300 words."


async def generate_summary(title: str, abstract: str, authors: str) -> str:
    prompt = f"Write a concise AI summary of this paper:\n\nTitle: {title}\nAuthors: {authors}\nAbstract: {abstract}"
    logger.info(f"Generating summary for: {title}")
    async with httpx.AsyncClient(timeout=httpx.Timeout(60.0)) as client:
        resp = await client.post(
            f"{OPENROUTER_BASE_URL}/chat/completions",
            json={
                "model": OPENROUTER_MODEL,
                "messages": [
                    {"role": "system", "content": SUMMARY_SYSTEM_PROMPT},
                    {"role": "user", "content": prompt},
                ],
                "max_tokens": 512,
            },
            headers={
                "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                "Content-Type": "application/json",
            },
        )
        logger.info(f"OpenRouter status: {resp.status_code}")
        if resp.status_code != 200:
            logger.error(f"OpenRouter error body: {resp.text[:500]}")
        resp.raise_for_status()
        data = resp.json()
        return data["choices"][0]["message"]["content"]


async def generate_answer(message: str, context: str | None = None) -> str:
    system_prompt = "You are a research assistant. Answer questions based on the provided context from research papers."
    if context:
        system_prompt += f"\n\nRelevant context from knowledge graph:\n{context}"

    async with httpx.AsyncClient(timeout=httpx.Timeout(120.0)) as client:
        resp = await client.post(
            f"{OPENROUTER_BASE_URL}/chat/completions",
            json={
                "model": OPENROUTER_MODEL,
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": message},
                ],
                "max_tokens": 1024,
            },
            headers={
                "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                "Content-Type": "application/json",
            },
        )
        logger.info(f"OpenRouter answer status: {resp.status_code}")
        if resp.status_code != 200:
            logger.error(f"OpenRouter error body: {resp.text[:500]}")
        resp.raise_for_status()
        data = resp.json()
        return data["choices"][0]["message"]["content"]
