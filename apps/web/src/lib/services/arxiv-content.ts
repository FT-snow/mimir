const ARXIV_HTML_URL = 'https://arxiv.org/html/{}'
const ARXIV_ABS_URL = 'https://arxiv.org/abs/{}'

const contentCache: Record<string, { sections: { heading: string; body: string }[]; citations: { text: string }[]; source: string }> = {}
const cacheOrder: string[] = []
const CACHE_MAX_SIZE = 200

function extractSectionsFromHtml(html: string): { heading: string; body: string }[] {
  const sections: { heading: string; body: string }[] = []
  try {
    const absMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/)
    if (absMatch) {
      sections.push({ heading: 'Abstract', body: absMatch[1] })
    }

    const headingRe = /<(h[23])(?:\s[^>]*)?>(.*?)<\/\1>/gi
    const headings: { level: string; text: string; end: number }[] = []
    let match: RegExpExecArray | null
    while ((match = headingRe.exec(html)) !== null) {
      const headingText = match[2].replace(/<[^>]+>/g, '').trim()
      if (!['abstract', 'references', 'reference', 'instructions for reporting errors'].includes(headingText.toLowerCase())) {
        headings.push({ level: match[1], text: headingText, end: match.index + match[0].length })
      }
    }

    for (let i = 0; i < headings.length; i++) {
      const h = headings[i]
      const start = h.end
      const nextStart = i + 1 < headings.length ? headings[i + 1].end : html.length
      const bodyHtml = html.slice(start, nextStart)

      const paraTexts: string[] = []
      const paraRe = /<p[^>]*>(.*?)<\/p>/gis
      let paraMatch: RegExpExecArray | null
      while ((paraMatch = paraRe.exec(bodyHtml)) !== null) {
        const text = paraMatch[1].replace(/<[^>]+>/g, '').trim()
        if (text.length >= 50) {
          paraTexts.push(text)
        }
      }

      if (paraTexts.length > 0) {
        sections.push({ heading: h.text, body: paraTexts.join(' ') })
      }
    }

    if (sections.length === 0) {
      const paraRe = /<p[^>]*>(.*?)<\/p>/gis
      let paraMatch: RegExpExecArray | null
      while ((paraMatch = paraRe.exec(html)) !== null) {
        const text = paraMatch[1].replace(/<[^>]+>/g, '').trim()
        if (text.length >= 100) {
          sections.push({ heading: '', body: text })
        }
      }
    }
  } catch {
  }

  if (sections.length === 0) {
    sections.push({ heading: 'Abstract', body: 'Full text not available for this paper version.' })
  }

  return sections
}

function extractCitationsFromHtml(html: string): { text: string }[] {
  const citations: { text: string }[] = []
  try {
    const bibMatch = html.match(/<ul[^>]*class=["']ltx_biblist["'][^>]*>(.*?)<\/ul>/is)
    if (bibMatch) {
      const liRe = /<li[^>]*>(.*?)<\/li>/gis
      let liMatch: RegExpExecArray | null
      while ((liMatch = liRe.exec(bibMatch[1])) !== null) {
        const text = liMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
        if (text && text.length > 20) {
          citations.push({ text: text.slice(0, 300) })
        }
      }
    } else {
      const refMatch = html.match(/<h[23][^>]*>\s*References?\s*<\/h[23]>(.*?)(?:<h[23]|<footer|<\/article|<\/body)/is)
      if (refMatch) {
        const refText = refMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
        const refs = refText.split(/\d+[\.\]]\s+/)
        for (const r of refs) {
          const trimmed = r.trim()
          if (trimmed && trimmed.length > 20) {
            citations.push({ text: trimmed.slice(0, 300) })
          }
        }
      }
    }
  } catch {
  }
  return citations
}

export async function fetchPaperContent(arxivId: string): Promise<{
  sections: { heading: string; body: string }[]
  citations: { text: string }[]
  source: string
} | null> {
  if (contentCache[arxivId]) {
    const idx = cacheOrder.indexOf(arxivId)
    if (idx > -1) cacheOrder.splice(idx, 1)
    cacheOrder.push(arxivId)
    return contentCache[arxivId]
  }

  try {
    const htmlUrl = ARXIV_HTML_URL.replace('{}', arxivId)
    const resp = await fetch(htmlUrl, {
      headers: { 'User-Agent': 'ResearchMeshEngine/1.0' },
    })

    if (resp.ok) {
      const html = await resp.text()
      if (html.length > 1000) {
        const sections = extractSectionsFromHtml(html)
        const citations = extractCitationsFromHtml(html)
        const result = { sections, citations, source: 'arxiv_html' as const }

        if (Object.keys(contentCache).length >= CACHE_MAX_SIZE) {
          const oldest = cacheOrder.shift()
          if (oldest) delete contentCache[oldest]
        }
        cacheOrder.push(arxivId)
        contentCache[arxivId] = result
        return result
      }
    }

    const absUrl = ARXIV_ABS_URL.replace('{}', arxivId)
    const absResp = await fetch(absUrl)
    if (absResp.ok) {
      const absHtml = await absResp.text()
      const absMatch = absHtml.match(/<blockquote class="abstract[^"]*"[^>]*>(.*?)<\/blockquote>/is)
      if (absMatch) {
        const abstract = absMatch[1].replace(/<[^>]+>/g, '').trim()
        return { sections: [{ heading: 'Abstract', body: abstract }], citations: [], source: 'arxiv_abstract' }
      }
    }

    return null
  } catch {
    return null
  }
}

export interface ArxivMetadata {
  title: string
  authors: string[]
  year?: number
  abstract: string
  arxivUrl: string
  pdfUrl: string
}

function decodeEntities(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

/** Title, authors, year and abstract from the citation meta tags on the arXiv abstract page. */
export async function fetchArxivMetadata(arxivId: string): Promise<ArxivMetadata | null> {
  try {
    const resp = await fetch(ARXIV_ABS_URL.replace('{}', arxivId), {
      headers: { 'User-Agent': 'ResearchMeshEngine/1.0' },
      signal: AbortSignal.timeout(15000),
    })
    if (!resp.ok) return null
    const html = await resp.text()
    const all = (name: string) =>
      [...html.matchAll(new RegExp(`<meta\\s+name="${name}"\\s+content="([^"]*)"`, 'gi'))].map((m) =>
        decodeEntities(m[1]).replace(/\s+/g, ' ').trim()
      )
    const title = all('citation_title')[0]
    if (!title) return null
    const year = parseInt(all('citation_date')[0] || '', 10)
    return {
      title,
      authors: all('citation_author').map((a) => a.split(', ').reverse().join(' ')),
      year: Number.isNaN(year) ? undefined : year,
      abstract: all('citation_abstract')[0] || '',
      arxivUrl: `https://arxiv.org/abs/${arxivId}`,
      pdfUrl: `https://arxiv.org/pdf/${arxivId}`,
    }
  } catch {
    return null
  }
}

export function getCachedIds(): string[] {
  return Object.keys(contentCache)
}
