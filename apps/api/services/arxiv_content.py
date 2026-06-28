"""Fetch full paper content (sections, citations) from arXiv HTML/API."""

import re
import logging
import httpx
from typing import Optional

logger = logging.getLogger(__name__)

ARXIV_HTML_URL = "https://arxiv.org/html/{}"
ARXIV_ABS_URL = "https://arxiv.org/abs/{}"

_content_cache: dict[str, dict] = {}
CACHE_MAX_SIZE = 200


def _extract_sections_from_html(html: str) -> list[dict]:
    sections = []
    try:
        abs_match = re.search(
            r'<meta\s+name=["\']description["\']\s+content=["\']([^"\']+)["\']',
            html,
        )
        if abs_match:
            sections.append({"heading": "Abstract", "body": abs_match.group(1)})

        headings = list(
            re.finditer(
                r'<(h[23])(?:\s[^>]*)?>(.*?)</\1>',
                html,
                re.IGNORECASE | re.DOTALL,
            )
        )

        for i, h in enumerate(headings):
            heading_text = re.sub(r'<[^>]+>', "", h.group(2)).strip()
            if heading_text.lower() in ("abstract", "references", "reference"):
                continue

            start = h.end()
            end = headings[i + 1].start() if i + 1 < len(headings) else len(html)
            body_html = html[start:end]

            para_texts = []
            for p in re.findall(
                r'<p[^>]*>(.*?)</p>', body_html, re.DOTALL | re.IGNORECASE
            ):
                text = re.sub(r'<[^>]+>', "", p).strip()
                if len(text) >= 50:
                    para_texts.append(text)

            if para_texts:
                sections.append(
                    {"heading": heading_text, "body": " ".join(para_texts)}
                )

        if not sections:
            for p in re.findall(
                r'<p[^>]*>(.*?)</p>', html, re.DOTALL | re.IGNORECASE
            ):
                text = re.sub(r'<[^>]+>', "", p).strip()
                if len(text) >= 100:
                    sections.append({"heading": "", "body": text})
    except Exception:
        pass

    if not sections:
        sections.append(
            {
                "heading": "Abstract",
                "body": "Full text not available for this paper version.",
            }
        )

    return sections


def _extract_citations_from_html(html: str) -> list[dict]:
    citations = []
    try:
        biblist = re.search(
            r'<ul[^>]*class=["\']ltx_biblist["\'][^>]*>(.*?)</ul>',
            html,
            re.DOTALL | re.IGNORECASE,
        )
        if biblist:
            for li in re.findall(
                r'<li[^>]*>(.*?)</li>', biblist.group(1), re.DOTALL | re.IGNORECASE
            ):
                text = re.sub(r'<[^>]+>', " ", li).strip()
                text = re.sub(r'\s+', " ", text)
                if text and len(text) > 20:
                    citations.append({"text": text[:300]})
        else:
            ref_match = re.search(
                r'<h[23][^>]*>\s*References?\s*</h[23]>(.*?)(?:<h[23]|<footer|</article|</body)',
                html,
                re.DOTALL | re.IGNORECASE,
            )
            if ref_match:
                ref_text = re.sub(r'<[^>]+>', " ", ref_match.group(1))
                ref_text = re.sub(r'\s+', " ", ref_text)
                refs = re.split(r'\d+[\.\]]\s+', ref_text)
                for r in refs:
                    r = r.strip()
                    if r and len(r) > 20:
                        citations.append({"text": r[:300]})
    except Exception:
        pass

    return citations


async def fetch_paper_content(arxiv_id: str) -> Optional[dict]:
    if arxiv_id in _content_cache:
        return _content_cache[arxiv_id]

    try:
        async with httpx.AsyncClient(
            timeout=httpx.Timeout(30.0), follow_redirects=True
        ) as client:
            url = ARXIV_HTML_URL.format(arxiv_id)
            resp = await client.get(
                url, headers={"User-Agent": "ResearchMeshEngine/1.0"}
            )

            if resp.status_code == 200 and len(resp.text) > 1000:
                html = resp.text
                sections = _extract_sections_from_html(html)
                citations = _extract_citations_from_html(html)

                result = {
                    "sections": sections,
                    "citations": citations,
                    "source": "arxiv_html",
                }

                if len(_content_cache) >= CACHE_MAX_SIZE:
                    _content_cache.clear()
                _content_cache[arxiv_id] = result

                return result
            else:
                logger.info(
                    f"arXiv HTML not available for {arxiv_id} "
                    f"(status={resp.status_code}), trying abstract fallback"
                )
                abs_resp = await client.get(ARXIV_ABS_URL.format(arxiv_id))
                if abs_resp.status_code == 200:
                    abs_match = re.search(
                        r'<blockquote class="abstract[^"]*"[^>]*>(.*?)</blockquote>',
                        abs_resp.text,
                        re.DOTALL | re.IGNORECASE,
                    )
                    if abs_match:
                        abstract = re.sub(r'<[^>]+>', "", abs_match.group(1)).strip()
                        result = {
                            "sections": [{"heading": "Abstract", "body": abstract}],
                            "citations": [],
                            "source": "arxiv_abstract",
                        }
                        return result

                return None

    except Exception as e:
        logger.warning(f"Failed to fetch arXiv content for {arxiv_id}: {e}")
        return None


async def search_papers(
    query: str, start: int = 0, max_results: int = 50
) -> Optional[list[dict]]:
    from services.semantic_scholar import _search_arxiv

    return await _search_arxiv(query, start, max_results)


def get_cached_ids() -> list[str]:
    return list(_content_cache.keys())
