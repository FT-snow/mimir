import { NextRequest, NextResponse } from 'next/server'
import { search as cogneeSearch } from '@/lib/services/cognee'
import { generateAnswer } from '@/lib/services/openrouter'

interface ChatRequest {
  message: string
  searchType?: string
}

interface ChatResponse {
  answer: string
  sources: { id: string; text: string; score?: number }[]
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json()

    if (!body.message || typeof body.message !== 'string') {
      return NextResponse.json({ error: 'Missing message in request body' }, { status: 400 })
    }

    const cogneeResults = await cogneeSearch(body.message)
    const contexts = Array.isArray(cogneeResults)
      ? cogneeResults.map((r: any) => ({
          id: r.id || r.nodeId || '',
          text: r.text || r.content || '',
          score: r.score ?? r.relevance,
        }))
      : []

    const contextText = contexts
      .filter((c) => c.text)
      .map((c) => c.text)
      .join('\n\n')

    const answer = await generateAnswer(body.message, contextText)

    return NextResponse.json({
      answer,
      sources: contexts,
    } satisfies ChatResponse)
  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json({ error: 'Chat failed' }, { status: 500 })
  }
}
