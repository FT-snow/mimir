import { NextResponse } from 'next/server'
import { getGraph } from '@/lib/services/cognee'
import { buildSampleGraph } from '@/lib/services/sample-graph'

interface GraphStats {
  totalNodes: number
  totalEdges: number
  byType: Record<string, number>
  source: 'live' | 'sample'
}

function toStats(nodes: { type?: string }[], edges: unknown[], source: GraphStats['source']): GraphStats {
  const byType: Record<string, number> = {}
  for (const node of nodes) {
    const t = node.type || 'unknown'
    byType[t] = (byType[t] || 0) + 1
  }
  return { totalNodes: nodes.length, totalEdges: edges.length, byType, source }
}

export async function GET() {
  try {
    const rawGraph = await getGraph("ef446883-7ed2-5f27-9a25-cb9996875a36")

    return NextResponse.json(toStats(rawGraph.nodes || [], rawGraph.edges || [], 'live'))
  } catch (error) {
    console.error('Graph stats error, serving bundled library:', error)
    const { nodes, edges } = buildSampleGraph()
    return NextResponse.json(toStats(nodes, edges, 'sample'))
  }
}
