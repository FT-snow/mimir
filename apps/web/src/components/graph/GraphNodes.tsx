"use client"

import { useRef, useMemo, useEffect, useState, useCallback } from "react"
import * as THREE from "three"
import { Html } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { apiClient } from "@/lib/api"

type GraphNode = {
  id: string
  label: string
  type: string
  x: number
  y: number
  z: number
  size: number
  color: string
  emphasis: number
  clusterId: number
  neighborCount: number
}

type GraphEdge = {
  source: string
  target: string
  label: string
  weight: number
}

type ClusterInfo = {
  clusterId: number
  label: string
  color: string
  nodeIds: string[]
}

const COLORS: Record<string, THREE.Color> = {
  paper: new THREE.Color("#D4A574"),
  concept: new THREE.Color("#9DB08C"),
  field: new THREE.Color("#8CB0C4"),
}

const NODE_VERTEX_SHADER = `
  uniform float uProgress;
  attribute float aSize;
  attribute float aHighlight;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vHighlight;

  void main() {
    vec3 pos = position * uProgress;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float boost = aHighlight > 2.5 ? 2.0 : (aHighlight > 1.5 ? 1.4 : 1.0);
    gl_PointSize = aSize * boost * (250.0 / -mvPosition.z);
    gl_PointSize = clamp(gl_PointSize, 2.0, 60.0);
    gl_Position = projectionMatrix * mvPosition;
    vColor = aColor;
    vHighlight = aHighlight;
  }
`

const NODE_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vHighlight;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float alpha = 1.0 - smoothstep(0.3, 0.5, d);
    if (alpha < 0.01) discard;
    float brightness = 1.0;
    vec3 col = vColor;
    if (vHighlight > 2.5) {
      brightness = 1.0 + 0.6 * alpha;
      col = vColor + vec3(0.6, 0.6, 0.6);
    } else if (vHighlight > 1.5) {
      brightness = 1.0 + 0.3 * alpha;
    } else if (vHighlight < 0.5) {
      brightness = 0.3;
    }
    gl_FragColor = vec4(col * brightness, alpha);
  }
`

const EDGE_VERTEX_SHADER = `
  uniform float uProgress;
  attribute float aHighlight;
  varying float vHighlight;

  void main() {
    vec3 pos = position * uProgress;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    vHighlight = aHighlight;
  }
`

const EDGE_FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform float uEdgeDensity;
  varying float vHighlight;

  void main() {
    float alpha = uEdgeDensity * (0.08 + vHighlight * 0.35);
    vec3 col = uColor * (0.5 + vHighlight * 0.5);
    gl_FragColor = vec4(col, alpha);
  }
`

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

export default function GraphNodes({
  onNodeClick,
  showEdges = true,
  filterType = "all",
  onReady,
}: {
  onNodeClick?: (node: GraphNode) => void
  showEdges?: boolean
  filterType?: string
  onReady?: () => void
}) {
  const [nodes, setNodes] = useState<GraphNode[]>([])
  const [edges, setEdges] = useState<GraphEdge[]>([])
  const [clusters, setClusters] = useState<ClusterInfo[]>([])
  const [highlightedId, setHighlightedId] = useState<string | null>(null)
  const [connectedIds, setConnectedIds] = useState<Set<string>>(new Set())
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const nodeUniforms = useRef({
    uProgress: { value: 0 },
  })
  const edgeUniforms = useRef({
    uProgress: { value: 0 },
    uColor: { value: new THREE.Color("#D4A574") },
    uEdgeDensity: { value: 1.0 },
  })
  const progress = useRef(0)

  useEffect(() => {
    apiClient.get("/api/graph/nodes").then((data) => {
      const rawNodes: GraphNode[] = (data.nodes ?? []).map((n: any) => ({
        ...n,
        emphasis: n.emphasis ?? 0,
        clusterId: n.clusterId ?? 0,
        neighborCount: n.neighborCount ?? 0,
      }))
      const nodeIds = new Set(rawNodes.map(n => n.id))
      const rawEdges: GraphEdge[] = (data.edges ?? [])
        .filter((e: any) => nodeIds.has(e.source || e.sourceId) && nodeIds.has(e.target || e.targetId))
      const rawClusters: ClusterInfo[] = data.clusters ?? []

      setNodes(rawNodes)
      setEdges(rawEdges)
      setClusters(rawClusters)
      onReady?.()
    }).catch(() => { console.warn("Failed to fetch graph data"); onReady?.() })
  }, [])

  const degreeMap = useMemo(() => {
    const deg = new Map<string, number>()
    for (const e of edges) {
      deg.set(e.source, (deg.get(e.source) || 0) + 1)
      deg.set(e.target, (deg.get(e.target) || 0) + 1)
    }
    return deg
  }, [edges])

  const handleNodeClick = useCallback((node: GraphNode) => {
    if (highlightedId === node.id) {
      setHighlightedId(null)
      setConnectedIds(new Set())
    } else {
      setHighlightedId(node.id)
      const conn = new Set<string>()
      for (const e of edges) {
        if (e.source === node.id) conn.add(e.target)
        if (e.target === node.id) conn.add(e.source)
      }
      setConnectedIds(conn)
      onNodeClick?.(node)
    }
  }, [highlightedId, edges, onNodeClick])

  const positionedNodes = useMemo(() => {
    if (nodes.length === 0) return nodes

    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    const scale = 0.5
    const result = [...nodes]
    const sorted = result
      .map((n, i) => ({ n, i, deg: degreeMap.get(n.id) || 0 }))
      .sort((a, b) => b.deg - a.deg)

    for (let idx = 0; idx < sorted.length; idx++) {
      const { n, i } = sorted[idx]
      const r = scale * Math.sqrt(idx + 1)
      const theta = (idx + 1) * goldenAngle
      const typeWave = n.type === "field" ? 1.2 : n.type === "concept" ? -1.2 : 0
      result[i] = {
        ...n,
        x: r * Math.cos(theta),
        y: typeWave + Math.sin(theta * 2 + idx * 0.1) * 0.3 * r * 0.1,
        z: r * Math.sin(theta),
      }
    }

    return result
  }, [nodes, degreeMap])

  const visibleNodes = useMemo(() => {
    if (filterType === "all") return positionedNodes
    return positionedNodes.filter(n => n.type === filterType)
  }, [positionedNodes, filterType])

  const nodeMap = useMemo(() => new Map(visibleNodes.map((n) => [n.id, n])), [visibleNodes])

  const visibleEdges = useMemo(() => {
    if (filterType === "all") return edges
    return edges.filter(e => {
      const s = nodeMap.get(e.source)
      const t = nodeMap.get(e.target)
      return s !== undefined || t !== undefined
    })
  }, [edges, nodeMap, filterType])

  const nodeBuffer = useMemo(() => {
    const count = visibleNodes.length
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const n = visibleNodes[i]
      positions[i * 3] = n.x
      positions[i * 3 + 1] = n.y
      positions[i * 3 + 2] = n.z

      const c = COLORS[n.type] || COLORS.field
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b

      const deg = degreeMap.get(n.id) || 0
      sizes[i] = 2.5 + (n.emphasis || 0) * 2 + Math.min(deg, 30) * 0.25
    }

    const highlights = new Float32Array(count).fill(0.5)

    return { positions, colors, sizes, highlights, count }
  }, [visibleNodes, degreeMap])

  const edgeBuffer = useMemo(() => {
    const validEdges = visibleEdges.filter(e => {
      const s = nodeMap.get(e.source)
      const t = nodeMap.get(e.target)
      return s !== undefined && t !== undefined
    })

    const count = validEdges.length
    const positions = new Float32Array(count * 6)
    const highlights = new Float32Array(count * 2)

    for (let i = 0; i < count; i++) {
      const e = validEdges[i]
      const s = nodeMap.get(e.source)!
      const t = nodeMap.get(e.target)!
      positions[i * 6] = s.x
      positions[i * 6 + 1] = s.y
      positions[i * 6 + 2] = s.z
      positions[i * 6 + 3] = t.x
      positions[i * 6 + 4] = t.y
      positions[i * 6 + 5] = t.z
      highlights[i * 2] = 0
      highlights[i * 2 + 1] = 0
    }

    return { positions, highlights, count }
  }, [visibleEdges, nodeMap])

  const nodeGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute("position", new THREE.BufferAttribute(nodeBuffer.positions, 3))
    geo.setAttribute("aColor", new THREE.BufferAttribute(nodeBuffer.colors, 3))
    geo.setAttribute("aSize", new THREE.BufferAttribute(nodeBuffer.sizes, 1))
    geo.setAttribute("aHighlight", new THREE.BufferAttribute(new Float32Array(nodeBuffer.count).fill(1), 1))
    return geo
  }, [nodeBuffer])

  const edgeGeometry = useMemo(() => {
    if (edgeBuffer.count === 0) return null
    const geo = new THREE.BufferGeometry()
    geo.setAttribute("position", new THREE.BufferAttribute(edgeBuffer.positions, 3))
    geo.setAttribute("aHighlight", new THREE.BufferAttribute(new Float32Array(edgeBuffer.count * 2).fill(0), 1))
    return geo
  }, [edgeBuffer])

  const handlePointsClick = useCallback((e: any) => {
    e.stopPropagation()
    if (e.index === undefined) return
    const node = visibleNodes[e.index]
    if (!node) return
    handleNodeClick(node)
  }, [visibleNodes, handleNodeClick])

  const handlePointerOver = useCallback((e: any) => {
    e.stopPropagation()
    if (e.index !== undefined) setHoveredIndex(e.index)
  }, [])

  const handlePointerOut = useCallback(() => {
    setHoveredIndex(null)
  }, [])

  useEffect(() => {
    if (!nodeGeometry) return
    const attr = nodeGeometry.getAttribute("aHighlight") as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    for (let i = 0; i < visibleNodes.length; i++) {
      const id = visibleNodes[i].id
      if (id === highlightedId) arr[i] = 3
      else if (connectedIds.has(id)) arr[i] = 2
      else arr[i] = highlightedId ? 0.25 : 1
    }
    attr.needsUpdate = true
  }, [highlightedId, connectedIds, visibleNodes, nodeGeometry])

  useEffect(() => {
    if (!edgeGeometry) return
    const attr = edgeGeometry.getAttribute("aHighlight") as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    const validEdges = visibleEdges.filter(e => {
      const s = nodeMap.get(e.source)
      const t = nodeMap.get(e.target)
      return s !== undefined && t !== undefined
    })
    for (let i = 0; i < validEdges.length; i++) {
      const e = validEdges[i]
      const val = highlightedId !== null && (e.source === highlightedId || e.target === highlightedId) ? 1 : 0
      arr[i * 2] = val
      arr[i * 2 + 1] = val
    }
    attr.needsUpdate = true
  }, [highlightedId, visibleEdges, nodeMap, edgeGeometry])

  useEffect(() => {
    const total = visibleEdges.length
    edgeUniforms.current.uEdgeDensity.value = Math.max(0.08, 1.0 - total / 2000)
  }, [visibleEdges])

  useFrame(() => {
    if (progress.current < 1) {
      progress.current = Math.min(progress.current + 0.02, 1)
      const p = easeOutCubic(progress.current)
      nodeUniforms.current.uProgress.value = p
      edgeUniforms.current.uProgress.value = p
    }
  })

  if (visibleNodes.length === 0) return null

  return (
    <>
      <points
        geometry={nodeGeometry}
        onClick={handlePointsClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        frustumCulled={false}
      >
        <shaderMaterial
          uniforms={nodeUniforms.current}
          vertexShader={NODE_VERTEX_SHADER}
          fragmentShader={NODE_FRAGMENT_SHADER}
          transparent
          depthWrite={false}
        />
      </points>

      {showEdges && edgeGeometry && (
        <lineSegments geometry={edgeGeometry} frustumCulled={false}>
          <shaderMaterial
            uniforms={edgeUniforms.current}
            vertexShader={EDGE_VERTEX_SHADER}
            fragmentShader={EDGE_FRAGMENT_SHADER}
            transparent
            depthWrite={false}
          />
        </lineSegments>
      )}

      {hoveredIndex !== null && hoveredIndex < visibleNodes.length && (() => {
        const n = visibleNodes[hoveredIndex]
        const deg = degreeMap.get(n.id) || 0
        return (
          <Html position={[n.x, n.y, n.z]} center distanceFactor={5} style={{ pointerEvents: "none" }}>
            <div className="px-2.5 py-1.5 bg-black/80 backdrop-blur-sm border border-white/10 text-[11px] text-white/90 whitespace-nowrap rounded">
              <span>{n.label}</span>
              {deg > 0 && <span className="text-white/40 ml-1.5">{deg}</span>}
            </div>
          </Html>
        )
      })()}
    </>
  )
}
