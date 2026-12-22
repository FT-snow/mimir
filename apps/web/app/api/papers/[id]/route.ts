import { NextRequest, NextResponse } from 'next/server'
import { fetchArxivMetadata, fetchPaperContent } from '@/lib/services/arxiv-content'
import { fallbackPapers as FALLBACK_PAPERS } from '@/lib/services/fallback-papers'

interface PaperContentResponse {
  paperId: string
  title: string
  abstract: string
  authors: string[]
  year?: number
  citationCount?: number
  sections?: { heading: string; body: string }[]
  citations?: { title: string; authors: string; year?: number }[]
  isFallback?: boolean
  source: string
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const fallback = FALLBACK_PAPERS.find((p) => p.id === id)
    if (fallback) {
      return NextResponse.json({
        paperId: fallback.id,
        title: fallback.title,
        abstract: fallback.abstract,
        authors: fallback.authors,
        year: fallback.year,
        field: fallback.field,
        citationCount: fallback.citationCount,
        doi: fallback.doi,
        sections: [{ heading: "Abstract", body: fallback.abstract }],
        citations: [],
        source: 'fallback',
      })
    }

    const isArxivId = /^\d{4}\.\d{4,5}(v\d+)?$/.test(id) || /^arxiv:/i.test(id)
    if (!isArxivId) {
      return NextResponse.json({ error: 'Paper not found' }, { status: 404 })
    }

    const arxivId = id.replace(/^arxiv:/i, '')
    const [content, metadata] = await Promise.all([fetchPaperContent(arxivId), fetchArxivMetadata(arxivId)])
    if (!content) {
      return NextResponse.json({ error: 'Paper content not available' }, { status: 404 })
    }
    return NextResponse.json({
      paperId: id,
      ...metadata,
      ...content,
      source: 'arxiv',
    })
  } catch (error) {
    console.error('Paper fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch paper content' }, { status: 500 })
  }
}
