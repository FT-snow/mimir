import { NextRequest, NextResponse } from 'next/server'
import { generateSummary } from '@/lib/services/openrouter'

interface SummaryRequest {
  title: string
  abstract: string
  authors: string | string[]
}

interface SummaryResponse {
  summary: string
}

export async function POST(request: NextRequest) {
  try {
    const body: SummaryRequest = await request.json()

    if (!body.title || !body.abstract) {
      return NextResponse.json({ error: 'Missing title or abstract' }, { status: 400 })
    }

    const summary = await generateSummary(body.title, body.abstract, Array.isArray(body.authors) ? body.authors.join(", ") : body.authors)

    return NextResponse.json({ summary } satisfies SummaryResponse)
  } catch (error) {
    console.error('Summary error:', error)
    return NextResponse.json({ error: 'Failed to generate summary' }, { status: 500 })
  }
}
