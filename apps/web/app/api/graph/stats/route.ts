import { NextRequest, NextResponse } from 'next/server'
import { getGraph } from '@/lib/services/cognee'

interface GraphStats {
  totalNodes: number
  totalEdges: number
  byType: Record<string, number>
}

export async function GET(_request: NextRequest) {
  try {
    const rawGraph = await getGraph("ef446883-7ed2-5f27-9a25-cb9996875a36")

    const byType: Record<string, number> = {}
    for (const node of rawGraph.nodes || []) {
      const t = node.type || 'unknown'
      byType[t] = (byType[t] || 0) + 1
    }

    return NextResponse.json({
      totalNodes: (rawGraph.nodes || []).length,
      totalEdges: (rawGraph.edges || []).length,
      byType,
    } satisfies GraphStats)
  } catch (error) {
    console.error('Graph stats error:', error)
    return NextResponse.json({ error: 'Failed to fetch graph stats' }, { status: 500 })
  }
}
