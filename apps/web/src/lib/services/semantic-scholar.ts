import { FallbackPaper, fallbackPapers } from './fallback-papers'

export interface SearchResult {
  id: string
  title: string
  authors: string[]
  year: number
  citationCount: number
  field: string
  abstract: string
  doi: string | null
  relevanceScore: number
}

export interface SearchResponse {
  results: SearchResult[]
  total: number
}

const ARXIV_URL = 'https://export.arxiv.org/api/query'
const SEMANTIC_SCHOLAR_URL = 'https://api.semanticscholar.org/graph/v1/paper/search'
const USER_AGENT = 'ResearchMeshEngine/1.0 (https://github.com/your-repo)'

class RateLimiter {
  private maxRate: number
  private perSeconds: number
  private tokens: number
  private lastChecked: number
  private lock: Promise<void> = Promise.resolve()

  constructor(maxRate = 5, perSeconds = 60) {
    this.maxRate = maxRate
    this.perSeconds = perSeconds
    this.tokens = maxRate
    this.lastChecked = Date.now()
  }

  async acquire(): Promise<void> {
    const now = Date.now()
    const elapsed = (now - this.lastChecked) / 1000
    this.tokens = Math.min(this.maxRate, this.tokens + elapsed * (this.maxRate / this.perSeconds))
    this.lastChecked = now

    if (this.tokens >= 1) {
      this.tokens -= 1
      return
    }

    const waitTime = (1 - this.tokens) * (this.perSeconds / this.maxRate) * 1000
    this.tokens = 0
    this.lastChecked = now + waitTime
    await new Promise(resolve => setTimeout(resolve, waitTime))
  }
}

class TTLCache {
  private maxsize: number
  private ttl: number
  private cache: Map<string, { expiresAt: number; value: SearchResponse }> = new Map()

  constructor(maxsize = 256, ttl = 3600) {
    this.maxsize = maxsize
    this.ttl = ttl * 1000
  }

  get(key: string): SearchResponse | undefined {
    const entry = this.cache.get(key)
    if (!entry) return undefined
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key)
      return undefined
    }
    return entry.value
  }

  set(key: string, value: SearchResponse): void {
    this.cache.set(key, { expiresAt: Date.now() + this.ttl, value })
    if (this.cache.size > this.maxsize) {
      const oldest = this.cache.keys().next().value
      if (oldest) this.cache.delete(oldest)
    }
  }
}

const rateLimiter = new RateLimiter()
const searchCache = new TTLCache()

async function searchArxiv(q: string, page: number, limit: number): Promise<SearchResponse | null> {
  const offset = page * limit
  const params = new URLSearchParams({
    search_query: `all:${q}`,
    start: String(offset),
    max_results: String(limit),
    sortBy: 'relevance',
    sortOrder: 'descending',
  })

  try {
    await new Promise(resolve => setTimeout(resolve, 300))
    const resp = await fetch(`${ARXIV_URL}?${params}`, { signal: AbortSignal.timeout(15000) })
    if (!resp.ok) return null
    const xml = await resp.text()

    const results: SearchResult[] = []
    const entryRe = /<entry[\s\S]*?<\/entry>/gi
    let entryMatch: RegExpExecArray | null
    while ((entryMatch = entryRe.exec(xml)) !== null) {
      const entry = entryMatch[0]
      const idMatch = entry.match(/<id>([^<]+)<\/id>/)
      const titleMatch = entry.match(/<title>([^<]+)<\/title>/)
      const summaryMatch = entry.match(/<summary>([\s\S]*?)<\/summary>/)
      const publishedMatch = entry.match(/<published>([^<]+)<\/published>/)
      const authorMatches = [...entry.matchAll(/<author>[\s\S]*?<name>([^<]+)<\/name>[\s\S]*?<\/author>/gi)]
      const doiLinkMatch = entry.match(/<link[^>]*title="doi"[^>]*href="([^"]+)"/)

      const id = idMatch ? idMatch[1].trim().split('/').pop() || '' : ''
      const title = titleMatch ? titleMatch[1].trim().replace(/\n\s+/g, ' ') : ''
      const summary = summaryMatch ? summaryMatch[1].trim().replace(/\n\s+/g, ' ').slice(0, 5000) : ''
      const published = publishedMatch ? publishedMatch[1] : ''
      const year = published ? parseInt(published.slice(0, 4)) || 0 : 0
      const authors = authorMatches.map(m => m[1].trim())
      const doi = doiLinkMatch ? doiLinkMatch[1].replace('https://doi.org/', '') : null

      results.push({ id, title, authors, year, citationCount: 0, field: '', abstract: summary, doi, relevanceScore: 1.0 })
    }

    if (results.length === 0) return null

    const totalMatch = xml.match(/<opensearch:totalResults[^>]*>(\d+)<\/opensearch:totalResults>/)
    const total = totalMatch ? parseInt(totalMatch[1]) : results.length
    return { results, total: Math.max(total, results.length) }
  } catch {
    return null
  }
}

function matchFallback(q: string): SearchResult[] {
  const ql = q.toLowerCase()
  const keywords = ql.split(/\s+/)
  const scored: { matches: number; paper: FallbackPaper }[] = []

  for (const paper of fallbackPapers) {
    const text = `${paper.title} ${paper.abstract} ${paper.field || ''}`.toLowerCase()
    const matches = keywords.filter(kw => text.includes(kw)).length
    if (matches > 0) {
      scored.push({ matches, paper })
    }
  }

  scored.sort((a, b) => b.matches - a.matches)
  return scored.map(s => ({
    id: s.paper.id,
    title: s.paper.title,
    authors: s.paper.authors,
    year: s.paper.year,
    citationCount: s.paper.citationCount,
    field: s.paper.field,
    abstract: s.paper.abstract,
    doi: s.paper.doi,
    relevanceScore: s.paper.relevanceScore,
  }))
}

export async function searchPapers(q: string, page: number, limit: number): Promise<SearchResponse> {
  const cacheKey = `search:${q}:${page}:${limit}`
  const cached = searchCache.get(cacheKey)
  if (cached) return cached

  const params = new URLSearchParams({
    query: q,
    limit: String(limit),
    offset: String(page * limit),
    fields: 'paperId,title,authors,year,abstract,citationCount,externalIds',
  })

  let ssSuccess = false
  try {
    await rateLimiter.acquire()
    const resp = await fetch(`${SEMANTIC_SCHOLAR_URL}?${params}`, {
      headers: { 'User-Agent': USER_AGENT },
      signal: AbortSignal.timeout(8000),
    })

    if (resp.status !== 429 && resp.ok) {
      const data = await resp.json()
      const ssResults: SearchResult[] = (data.data || []).map((paper: any, i: number) => ({
        id: paper.paperId || String(i),
        title: paper.title || '',
        authors: (paper.authors || []).map((a: any) => a.name || '').filter(Boolean),
        year: paper.year || 0,
        citationCount: paper.citationCount || 0,
        field: '',
        abstract: paper.abstract || '',
        doi: paper.externalIds?.DOI || null,
        relevanceScore: 1.0,
      }))

      if (ssResults.length > 0) {
        const response: SearchResponse = { results: ssResults, total: data.total || ssResults.length }
        searchCache.set(cacheKey, response)
        ssSuccess = true
        return response
      }
    }
  } catch {
  }

  if (!ssSuccess) {
    const arxivResult = await searchArxiv(q, page, limit)
    if (arxivResult && arxivResult.results.length > 0) {
      searchCache.set(cacheKey, arxivResult)
      return arxivResult
    }
  }

  const fallback = matchFallback(q)
  if (fallback.length > 0) {
    const response: SearchResponse = { results: fallback.slice(0, limit), total: fallback.length }
    searchCache.set(cacheKey, response)
    return response
  }

  return { results: [], total: 0 }
}
