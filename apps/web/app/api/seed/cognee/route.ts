import { NextRequest, NextResponse } from 'next/server'
import { addText } from '@/lib/services/cognee'

interface SeedCogneeRequest {
  title: string
  abstract: string
  authors: string | string[]
  year?: number
  citationCount?: number
}

interface SeedPaperResponse {
  status: string
  paperId?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: SeedCogneeRequest = await request.json()

    if (!body.title || !body.abstract) {
      return NextResponse.json({ error: 'Missing title or abstract' }, { status: 400 })
    }

    const authors = Array.isArray(body.authors) ? body.authors.join(', ') : body.authors || 'Unknown'

    const formattedText = [
      `Title: ${body.title}`,
      `Authors: ${authors}`,
      body.year ? `Year: ${body.year}` : null,
      body.citationCount !== undefined ? `Citations: ${body.citationCount}` : null,
      '',
      body.abstract,
    ]
      .filter(Boolean)
      .join('\n')

    const result = await addText([formattedText])

    return NextResponse.json({
      status: 'seeded',
      paperId: result?.id || result?.documentId || body.title,
    } satisfies SeedPaperResponse)
  } catch (error) {
    console.error('Seed cognee error:', error)
    return NextResponse.json({ error: 'Failed to seed cognee' }, { status: 500 })
  }
}
