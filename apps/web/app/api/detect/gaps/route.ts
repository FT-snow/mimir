import { NextRequest, NextResponse } from 'next/server'
import { search as cogneeSearch } from '@/lib/services/cognee'
import { getGraph } from '@/lib/services/cognee'
import { fallbackPapers as FALLBACK_PAPERS } from '@/lib/services/fallback-papers'
import { callLLM } from '@/lib/services/openrouter'

interface GapsRequest {
  notebookContent: string
}

export async function POST(request: NextRequest) {
  try {
    const body: GapsRequest = await request.json()

    if (!body.notebookContent || typeof body.notebookContent !== 'string') {
      return NextResponse.json({ error: 'Missing notebookContent in request body' }, { status: 400 })
    }

    let context = ''

    try {
      const cogneeResults = await cogneeSearch(body.notebookContent)
      if (Array.isArray(cogneeResults) && cogneeResults.length > 0) {
        context = cogneeResults
          .map((r: any) => r.text || r.content || '')
          .filter(Boolean)
          .join('\n\n')
      }
    } catch {
      // fall through
    }

    if (!context) {
      try {
        const graphData = await getGraph("ef446883-7ed2-5f27-9a25-cb9996875a36")
        const textNodes = (graphData.nodes || [])
          .filter((n: any) => n.text || n.content)
          .slice(0, 20)
        context = textNodes
          .map((n: any) => n.text || n.content)
          .join('\n\n')
      } catch {
        // fall through
      }
    }

    if (!context) {
      context = FALLBACK_PAPERS.map(
        (p) => `Title: ${p.title}\nAbstract: ${p.abstract}`
      ).join('\n\n---\n\n')
    }

    const systemPrompt = 'You are a research analyst. Given notebook content and knowledge graph context, identify concept combinations that are heavily referenced but have no paper directly addressing them. Return ONLY valid JSON.'
    const userPrompt = `Given this notebook content and context, identify concept combinations that are heavily referenced but have no paper directly addressing them.

Notebook Content:
${body.notebookContent.slice(0, 4000)}

Retrieved Context:
${context.slice(0, 8000)}

Return 5 unexplored research directions as a JSON array of short phrase strings. Each phrase should be concise (3-7 words).`

    const llmResponse = await callLLM(systemPrompt, userPrompt)

    let gaps: any[]
    try {
      gaps = JSON.parse(llmResponse)
    } catch {
      const jsonMatch = llmResponse.match(/\[[\s\S]*?\]/)
      if (jsonMatch) {
        try {
          gaps = JSON.parse(jsonMatch[0])
        } catch {
          console.warn('Gaps: failed to parse JSON from LLM response', llmResponse.slice(0, 200))
          gaps = []
        }
      } else {
        gaps = []
      }
    }

    return NextResponse.json(Array.isArray(gaps) ? gaps : [])
  } catch (error) {
    console.error('Gaps detection error:', error)
    return NextResponse.json({ error: 'Failed to detect research gaps' }, { status: 500 })
  }
}
