import { fallbackPapers, syntheticEdges } from './fallback-papers'

export interface SampleNode {
  id: string
  label: string
  type: 'paper' | 'concept' | 'field'
  degree: number
  cluster: string
  x: number
  y: number
  year?: number
  field?: string
}

export interface SampleEdge {
  source: string
  target: string
  label?: string
}

const fieldId = (field: string) => `field:${field}`

/** The bundled paper library as a graph: its papers, their fields, and the bundled links between papers. */
export function buildSampleGraph(): { nodes: SampleNode[]; edges: SampleEdge[] } {
  const nodes: SampleNode[] = fallbackPapers.map((p) => ({
    id: p.id,
    label: p.title,
    type: 'paper',
    degree: 0,
    cluster: p.field,
    x: 0,
    y: 0,
    year: p.year,
    field: p.field,
  }))

  for (const field of new Set(fallbackPapers.map((p) => p.field))) {
    nodes.push({ id: fieldId(field), label: field, type: 'field', degree: 0, cluster: field, x: 0, y: 0 })
  }

  // The bundled data links some pairs more than once. One link per pair keeps every count in the app the same.
  const pairs = new Map(syntheticEdges.map((e) => [[e.source, e.target].sort().join('|'), e]))

  const edges: SampleEdge[] = [
    ...pairs.values(),
    ...fallbackPapers.map((p) => ({ source: p.id, target: fieldId(p.field), label: 'in_field' })),
  ]

  const byId = new Map(nodes.map((n) => [n.id, n]))
  for (const e of edges) {
    byId.get(e.source)!.degree++
    byId.get(e.target)!.degree++
  }

  return { nodes, edges }
}
