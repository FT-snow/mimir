import { NextRequest, NextResponse } from 'next/server'
import { fetchPaperContent } from '@/lib/services/arxiv-content'

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const isArxivId = /^\d{4}\.\d{4,5}(v\d+)?$/.test(id) || /^arxiv:/i.test(id)
    if (!isArxivId) {
      return NextResponse.json({ error: 'Not a valid arXiv ID' }, { status: 400 })
    }

    const content = await fetchPaperContent(id)
    if (!content || !content.sections) {
      return NextResponse.json({ error: 'Failed to refresh paper content' }, { status: 500 })
    }

    return NextResponse.json({
      status: 'refreshed',
      sections: content.sections,
      citations: content.citations || [],
    })
  } catch (error) {
    console.error('Paper refresh error:', error)
    return NextResponse.json({ error: 'Failed to refresh paper content' }, { status: 500 })
  }
}
