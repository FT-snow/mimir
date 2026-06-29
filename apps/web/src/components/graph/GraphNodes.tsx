"use client"

import { useRef, useMemo, useEffect, useState, useCallback } from "react"
import * as THREE from "three"
import { Html } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { apiClient } from "@/lib/api"
import * as d3Force3d from "d3-force-3d"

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
  uniform float uTime;
  uniform float uProgress;
  attribute float aSize;
  attribute float aHighlight;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vHighlight;
  varying float vAlpha;

  void main() {
    vec3 pos = position * uProgress;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float ambientPulse = 1.0 + sin(uTime * 0.8 + position.x * 2.0 + position.y * 3.0) * 0.04;
    float hlPulse = 1.0 + sin(uTime * 2.5 + position.x * 4.0) * 0.08 * max(0.0, aHighlight - 1.0);
    float sizeBoost = max(0.0, aHighlight - 2.0);
    float boost = 1.0 + sizeBoost * 1.2 + sizeBoost * sizeBoost * 0.5;
    gl_PointSize = aSize * ambientPulse * hlPulse * boost * (350.0 / -mvPosition.z);
    gl_PointSize = clamp(gl_PointSize, 2.0, 180.0);
    gl_Position = projectionMatrix * mvPosition;
    vColor = aColor;
    vHighlight = aHighlight;
    vAlpha = 0.3 + aHighlight * 0.25;
  }
`

const NODE_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vHighlight;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = exp(-d * d * 8.0);
    float mid = exp(-d * d * 30.0);
    float core = exp(-d * d * 100.0);
    float brightness = 0.08 + vHighlight * 0.28;
    float glowContrib = glow * (0.3 + vHighlight * 0.15);
    float whiteCore = 0.0;
    if (vHighlight > 2.5) {
      whiteCore = core * 0.8 + mid * 0.3;
    }
    vec3 col = vColor * (brightness + glowContrib) + vColor * mid * 0.2 + vec3(1.0) * whiteCore;
    float alpha = glow * vAlpha * (0.6 + vHighlight * 0.15);
    gl_FragColor = vec4(col, alpha);
  }
`

const EDGE_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uProgress;
  attribute float aHighlight;
  varying float vHighlight;
  varying float vDepth;

  void main() {
    vec3 pos = position * uProgress;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    vHighlight = aHighlight;
    vDepth = -mvPosition.z;
  }
`

const EDGE_FRAGMENT_SHADER = `
  uniform vec3 uColor;
  varying float vHighlight;
  varying float vDepth;

  void main() {
    float depthFade = clamp(vDepth / 20.0, 0.3, 1.0);
    float alpha = (0.06 + vHighlight * 0.84) * depthFade;
    vec3 col = uColor * (0.8 + vHighlight * 0.4) + uColor * vHighlight * 0.3;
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
    uTime: { value: 0 },
    uProgress: { value: 0 },
  })
  const edgeUniforms = useRef({
    uTime: { value: 0 },
    uColor: { value: new THREE.Color("#D4A574") },
    uProgress: { value: 0 },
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

    const simNodes = nodes.map(n => ({
      ...n,
      x: n.x || (Math.random() - 0.5) * 12,
      y: n.y || (Math.random() - 0.5) * 12,
      z: n.z || (Math.random() - 0.5) * 12,
      fx: undefined as number | undefined,
      fy: undefined as number | undefined,
      fz: undefined as number | undefined,
    })) as any[]
    const simEdges = edges.map(e => ({ source: e.source, target: e.target }))

    const simulation = d3Force3d.forceSimulation(simNodes)
      .alphaDecay(0.02)
      .velocityDecay(0.28)
      .force("charge", d3Force3d.forceManyBody().strength(-250))
      .force("link", d3Force3d.forceLink(simEdges).id((d: any) => d.id).distance(3).strength(0.4))
      .force("center", d3Force3d.forceCenter(0, 0, 0))
      .force("collision", d3Force3d.forceCollide().radius((d: any) => 1.2))

    simulation.stop()
    for (let i = 0; i < 80; i++) simulation.tick()

    return simNodes.map((n: any, i: number) => ({
      ...nodes[i],
      x: n.x || 0,
      y: n.y || 0,
      z: n.z || 0,
    }))
  }, [nodes, edges])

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
      sizes[i] = 20 + (n.emphasis || 0) * 20 + Math.min(deg, 15) * 3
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
    geo.setAttribute("aHighlight", new THREE.BufferAttribute(new Float32Array(nodeBuffer.count).fill(0.5), 1))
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
      else arr[i] = highlightedId ? 0 : 0.5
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

  useFrame((state) => {
    const t = state.clock.elapsedTime
    nodeUniforms.current.uTime.value = t
    edgeUniforms.current.uTime.value = t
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
          blending={THREE.AdditiveBlending}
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
