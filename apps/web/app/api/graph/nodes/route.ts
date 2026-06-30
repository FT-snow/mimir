import { NextRequest, NextResponse } from 'next/server'
import { getGraph } from '@/lib/services/cognee'

interface GraphNode {
  id: string
  label: string
  type: 'paper' | 'concept' | 'field'
  degree: number
  cluster: string
  x: number
  y: number
}

interface GraphEdge {
  source: string
  target: string
  label?: string
}

interface GraphResponse {
  nodes: GraphNode[]
  edges: GraphEdge[]
  metadata: {
    totalNodes: number
    totalEdges: number
    clusters: Record<string, number>
  }
}

const SKIP_TYPES = new Set(['textsummary', 'documentchunk', 'textdocument'])

const TYPE_MAP: Record<string, 'paper' | 'concept' | 'field'> = {
  document: 'paper',
  entity: 'concept',
  paper: 'paper',
  concept: 'concept',
  field: 'field',
}

function spiralPositions(count: number): { x: number; y: number }[] {
  const positions: { x: number; y: number }[] = []
  for (let i = 0; i < count; i++) {
    const t = i / count
    const angle = 2 * Math.PI * 3 * t
    const radius = 5 * t
    positions.push({ x: radius * Math.cos(angle), y: radius * Math.sin(angle) })
  }
  return positions
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const q = searchParams.get('q') || undefined
    const paperId = searchParams.get('paper_id') || undefined
    const datasetId = searchParams.get('dataset_id') || undefined

    const rawGraph = await getGraph(datasetId || "ef446883-7ed2-5f27-9a25-cb9996875a36")

    const nodes: GraphNode[] = []
    const adjacency = new Map<string, Set<string>>()

    const filteredNodes = rawGraph.nodes.filter(
      (n: any) => !SKIP_TYPES.has((n.type || '').toLowerCase())
    )

    for (const raw of filteredNodes) {
      const id = raw.id || raw.name || ''
      if (!id) continue
      const label = raw.name || raw.id || 'unknown'
      const rawType = (raw.type || 'unknown').toLowerCase()
      const type = TYPE_MAP[rawType] || 'field'

      nodes.push({
        id,
        label,
        type,
        degree: 0,
        cluster: 'default',
        x: 0,
        y: 0,
      })
      adjacency.set(id, new Set())
    }

    const edges: GraphEdge[] = []
    for (const raw of rawGraph.edges || []) {
      const source = raw.source || raw.sourceId || ''
      const target = raw.target || raw.targetId || ''
      if (!source || !target) continue
      if (!adjacency.has(source) || !adjacency.has(target)) continue
      edges.push({ source, target, label: raw.label || raw.relationship || '' })
      adjacency.get(source)!.add(target)
      adjacency.get(target)!.add(source)
    }

    const nodeMap = new Map(nodes.map((n) => [n.id, n]))
    for (const [id, neighbors] of adjacency) {
      const node = nodeMap.get(id)
      if (node) node.degree = neighbors.size
    }

    const positions = spiralPositions(nodes.length)
    nodes.forEach((n, i) => {
      n.x = positions[i].x
      n.y = positions[i].y
    })

    const clusters: Record<string, number> = {}
    for (const n of nodes) {
      clusters[n.cluster] = (clusters[n.cluster] || 0) + 1
    }

    return NextResponse.json({
      nodes,
      edges,
      metadata: {
        totalNodes: nodes.length,
        totalEdges: edges.length,
        clusters,
      },
    } satisfies GraphResponse)
  } catch (error) {
    console.error('Graph nodes error:', error)
    return NextResponse.json({ error: 'Failed to fetch graph nodes' }, { status: 500 })
  }
}
