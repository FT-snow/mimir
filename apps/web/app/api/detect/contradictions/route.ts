import { NextRequest, NextResponse } from 'next/server'
import { search as cogneeSearch } from '@/lib/services/cognee'
import { getGraph } from '@/lib/services/cognee'
import { fallbackPapers as FALLBACK_PAPERS } from '@/lib/services/fallback-papers'
import { callLLM } from '@/lib/services/openrouter'

interface ContradictionRequest {
  notebookContent: string
}

export async function POST(request: NextRequest) {
  try {
    const body: ContradictionRequest = await request.json()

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
      // fall through to graph / fallback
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
        // fall through to fallback papers
      }
    }

    if (!context) {
      context = FALLBACK_PAPERS.map(
        (p) => `Title: ${p.title}\nAbstract: ${p.abstract}`
      ).join('\n\n---\n\n')
    }

    const systemPrompt = 'You are a research analyst. Given research notes and paper context, identify any contradictions, inconsistencies, or conflicting claims between different sources. Return ONLY valid JSON.'
    const userPrompt = `Analyze this notebook content for contradictions against the retrieved paper chunks.

Notebook Content:
${body.notebookContent.slice(0, 4000)}

Retrieved Context:
${context.slice(0, 8000)}

Return a JSON array of contradictions. Each object must have: "claim", "contradiction", "source". If no contradictions found, return [].`

    const llmResponse = await callLLM(systemPrompt, userPrompt)

    let contradictions: any[]
    try {
      contradictions = JSON.parse(llmResponse)
    } catch {
      const jsonMatch = llmResponse.match(/\[[\s\S]*?\]/)
      if (jsonMatch) {
        try {
          contradictions = JSON.parse(jsonMatch[0])
        } catch {
          console.warn('Contradictions: failed to parse JSON from LLM response', llmResponse.slice(0, 200))
          contradictions = []
        }
      } else {
        contradictions = []
      }
    }

    return NextResponse.json(Array.isArray(contradictions) ? contradictions : [])
  } catch (error) {
    console.error('Contradictions detection error:', error)
    return NextResponse.json({ error: 'Failed to detect contradictions' }, { status: 500 })
  }
}
