import { fallbackPapers } from "@/lib/services/fallback-papers"
import { buildSampleGraph } from "@/lib/services/sample-graph"

export type MeshPaper = { id: string; title: string; byline: string; x: number; y: number; r: number; links: number[] }

export const MESH_WIDTH = 1000
export const MESH_HEIGHT = 800

/**
 * A flat layout of the bundled paper library for the home page. Runs once at build time and is
 * deterministic, so the same library always draws the same picture.
 */
export function layoutMesh(): { papers: MeshPaper[]; edges: [number, number][] } {
  const index = new Map(fallbackPapers.map((p, i) => [p.id, i]))
  const edges = buildSampleGraph()
    .edges.filter((e) => index.has(e.source) && index.has(e.target))
    .map((e): [number, number] => [index.get(e.source)!, index.get(e.target)!])
  const n = fallbackPapers.length
  const links: Set<number>[] = Array.from({ length: n }, () => new Set())
  for (const [a, b] of edges) {
    links[a].add(b)
    links[b].add(a)
  }

  const golden = Math.PI * (3 - Math.sqrt(5))
  const order = [...links.keys()].sort((a, b) => links[b].size - links[a].size)
  const x = new Float64Array(n)
  const y = new Float64Array(n)
  order.forEach((node, rank) => {
    const radius = 22 * Math.sqrt(rank + 0.5)
    x[node] = radius * Math.cos(rank * golden)
    y[node] = radius * Math.sin(rank * golden)
  })

  const steps = 400
  for (let step = 0; step < steps; step++) {
    const heat = 1 - step / steps
    const dx = new Float64Array(n)
    const dy = new Float64Array(n)
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const vx = x[i] - x[j]
        const vy = y[i] - y[j]
        const d2 = Math.max(vx * vx + vy * vy, 9)
        const f = 520 / d2
        dx[i] += vx * f; dy[i] += vy * f
        dx[j] -= vx * f; dy[j] -= vy * f
      }
      dx[i] -= x[i] * 0.028
      dy[i] -= y[i] * 0.04
    }
    for (const [a, b] of edges) {
      const vx = x[b] - x[a]
      const vy = y[b] - y[a]
      const d = Math.hypot(vx, vy) || 1
      const f = ((d - 34) / d) * (0.9 / Math.sqrt(Math.min(links[a].size, links[b].size)))
      dx[a] += vx * f * 0.5; dy[a] += vy * f * 0.5
      dx[b] -= vx * f * 0.5; dy[b] -= vy * f * 0.5
    }
    for (let i = 0; i < n; i++) {
      const move = Math.hypot(dx[i], dy[i]) || 1
      const limited = Math.min(move, 24 * heat + 0.5) / move
      x[i] += dx[i] * limited
      y[i] += dy[i] * limited
    }
  }

  const pad = 20
  const minX = Math.min(...x), maxX = Math.max(...x), minY = Math.min(...y), maxY = Math.max(...y)
  const round = (v: number) => Math.round(v * 10) / 10

  const papers = fallbackPapers.map((p, i) => ({
    id: p.id,
    title: p.title,
    byline: [p.authors[0] + (p.authors.length > 1 ? " and others" : ""), p.year, p.field].join(" · "),
    x: round(pad + ((x[i] - minX) / (maxX - minX)) * (MESH_WIDTH - 2 * pad)),
    y: round(pad + ((y[i] - minY) / (maxY - minY)) * (MESH_HEIGHT - 2 * pad)),
    r: round(3 + Math.sqrt(links[i].size) * 1.7),
    links: [...links[i]].sort((a, b) => links[b].size - links[a].size),
  }))
  return { papers, edges }
}
