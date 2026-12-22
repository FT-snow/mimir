import { useCallback, useEffect, useState } from "react"
import { apiClient } from "@/lib/api"
import { isReadableId } from "@/lib/paper"

export type GraphNode = {
  id: string
  label: string
  type: "paper" | "concept" | "field"
  degree: number
  year?: number
  field?: string
}

export type GraphEdge = { source: string; target: string; label?: string }

export type GraphData = {
  nodes: GraphNode[]
  edges: GraphEdge[]
  /** "sample" means the graph service was unavailable and the bundled library is shown. */
  source: "live" | "sample"
}

export const NODE_COLORS: Record<GraphNode["type"], string> = {
  paper: "#D4A574",
  concept: "#9DB08C",
  field: "#8CB0C4",
}

/** Papers from the live graph service carry internal IDs the paper page cannot open, so those go to search. */
export function nodeHref(node: GraphNode): string {
  const readable = node.type === "paper" && isReadableId(node.id)
  return readable ? `/papers/${encodeURIComponent(node.id)}` : `/search?q=${encodeURIComponent(node.label)}`
}

let cached: Promise<GraphData> | null = null

function loadGraph(): Promise<GraphData> {
  cached ??= apiClient
    .get("/api/graph/nodes")
    .then((data) => ({ nodes: data.nodes ?? [], edges: data.edges ?? [], source: data.source ?? "live" }))
    .catch((err) => {
      cached = null
      throw err
    })
  return cached
}

export function invalidateGraph() {
  cached = null
}

export type GraphState = { status: "loading" } | { status: "error" } | { status: "ready"; data: GraphData }

export function useGraphData() {
  const [state, setState] = useState<GraphState>({ status: "loading" })

  const load = useCallback(() => {
    let cancelled = false
    loadGraph()
      .then((data) => !cancelled && setState({ status: "ready", data }))
      .catch(() => !cancelled && setState({ status: "error" }))
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => load(), [load])

  const retry = useCallback(() => {
    setState({ status: "loading" })
    load()
  }, [load])

  return { state, retry }
}
