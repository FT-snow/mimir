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
  paper: new THREE.Color("#C4956A"),
  concept: new THREE.Color("#8A9A7B"),
  field: new THREE.Color("#7B9FA6"),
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
    float pulse = 1.0 + sin(uTime * 2.0 + position.x * 4.0) * 0.06 * max(0.0, aHighlight - 1.0);
    float sizeBoost = 1.0 + max(0.0, aHighlight - 2.0) * 0.8;
    gl_PointSize = aSize * pulse * sizeBoost * (300.0 / -mvPosition.z);
    gl_PointSize = clamp(gl_PointSize, 2.0, 120.0);
    gl_Position = projectionMatrix * mvPosition;
    vColor = aColor;
    vHighlight = aHighlight;
    vAlpha = 0.4 + aHighlight * 0.2;
  }
`

const NODE_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vHighlight;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = exp(-d * d * 16.0);
    float core = exp(-d * d * 80.0);
    float brightness = 0.12 + vHighlight * 0.3;
    float whiteCore = 0.0;
    if (vHighlight > 2.5) {
      whiteCore = core * 0.6;
    }
    vec3 col = vColor * (brightness + glow * 0.25) + vec3(1.0) * whiteCore;
    float alpha = glow * vAlpha;
    gl_FragColor = vec4(col, alpha);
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
  varying float vHighlight;

  void main() {
    float alpha = 0.04 + vHighlight * 0.76;
    gl_FragColor = vec4(uColor, alpha);
  }
`

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

function ClusterHull({ nodePositions, color }: { nodePositions: THREE.Vector3[]; color: string }) {
  if (nodePositions.length < 3) return null

  const geometry = useMemo(() => {
    try {
      const geo = new THREE.BufferGeometry()
      const vertices = new Float32Array(nodePositions.flatMap(p => [p.x, p.y, p.z]))
      geo.setAttribute("position", new THREE.BufferAttribute(vertices, 3))
      return geo
    } catch {
      return null
    }
  }, [nodePositions])

  if (!geometry) return null

  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.04}
        wireframe={false}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

export default function GraphNodes({
  onNodeClick,
  showEdges = true,
  showClusters = true,
  filterType = "all",
}: {
  onNodeClick?: (node: GraphNode) => void
  showEdges?: boolean
  showClusters?: boolean
  filterType?: string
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
    uColor: { value: new THREE.Color("#C4956A") },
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
    }).catch(() => { console.warn("Failed to fetch graph data") })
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
      sizes[i] = 12 + (n.emphasis || 0) * 12 + Math.min(deg, 10) * 2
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

  const hullData = useMemo(() => {
    return clusters
      .map((c) => {
        const positions = c.nodeIds
          .map((id) => nodeMap.get(id))
          .filter((n): n is GraphNode => n !== undefined)
          .map((n) => new THREE.Vector3(n.x, n.y, n.z))
        return { positions, color: c.color }
      })
      .filter((h) => h.positions.length >= 3)
  }, [clusters, nodeMap])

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
    nodeUniforms.current.uTime.value = state.clock.elapsedTime
    if (progress.current < 1) {
      progress.current = Math.min(progress.current + 0.015, 1)
      const t = easeOutCubic(progress.current)
      nodeUniforms.current.uProgress.value = t
      edgeUniforms.current.uProgress.value = t
    }
  })

  if (visibleNodes.length === 0) return null

  return (
    <>
      {showClusters && hullData.map((h, i) => (
        <ClusterHull key={i} nodePositions={h.positions} color={h.color} />
      ))}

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
