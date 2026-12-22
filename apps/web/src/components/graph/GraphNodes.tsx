"use client"

import { useRef, useMemo, useEffect, useState, useCallback } from "react"
import * as THREE from "three"
import { Html } from "@react-three/drei"
import { useFrame, type ThreeEvent } from "@react-three/fiber"
import { NODE_COLORS, type GraphEdge, type GraphNode } from "@/lib/graph-data"

type PositionedNode = GraphNode & { x: number; y: number; z: number }

export const SPIRAL_SCALE = 0.7

const COLORS: Record<string, THREE.Color> = {
  paper: new THREE.Color(NODE_COLORS.paper),
  concept: new THREE.Color(NODE_COLORS.concept),
  field: new THREE.Color(NODE_COLORS.field),
}

const NODE_VERTEX_SHADER = `
  uniform float uProgress;
  uniform float uPixelRatio;
  attribute float aSize;
  attribute float aHighlight;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vHighlight;

  void main() {
    vec3 pos = position * uProgress;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float boost = aHighlight > 2.5 ? 2.0 : (aHighlight > 1.5 ? 1.4 : 1.0);
    gl_PointSize = uPixelRatio * clamp(aSize * boost * (110.0 / -mvPosition.z), 3.0, 40.0);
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
    float alpha = 1.0 - smoothstep(0.44, 0.5, d);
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
    float alpha = uEdgeDensity * (0.2 + vHighlight * 0.8);
    vec3 col = uColor * (0.5 + vHighlight * 0.5);
    gl_FragColor = vec4(col, alpha);
  }
`

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

export default function GraphNodes({
  nodes,
  edges,
  selectedId,
  onSelect,
  showEdges = true,
  filterType = "all",
  reducedMotion = false,
}: {
  nodes: GraphNode[]
  edges: GraphEdge[]
  selectedId: string | null
  onSelect: (id: string | null) => void
  showEdges?: boolean
  filterType?: string
  reducedMotion?: boolean
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const [nodeUniforms] = useState(() => ({
    uProgress: { value: 0 },
    uPixelRatio: { value: 1 },
  }))
  const [edgeUniforms] = useState(() => ({
    uProgress: { value: 0 },
    uColor: { value: new THREE.Color("#D4A574") },
    uEdgeDensity: { value: 1.0 },
  }))
  const nodeMaterial = useRef<THREE.ShaderMaterial>(null)
  const edgeMaterial = useRef<THREE.ShaderMaterial>(null)
  const progress = useRef(0)

  const connectedIds = useMemo(() => {
    const conn = new Set<string>()
    if (!selectedId) return conn
    for (const e of edges) {
      if (e.source === selectedId) conn.add(e.target)
      if (e.target === selectedId) conn.add(e.source)
    }
    return conn
  }, [selectedId, edges])

  const positionedNodes = useMemo(() => {
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    const result = new Array<PositionedNode>(nodes.length)
    const sorted = nodes.map((n, i) => ({ n, i })).sort((a, b) => b.n.degree - a.n.degree)

    for (let idx = 0; idx < sorted.length; idx++) {
      const { n, i } = sorted[idx]
      const r = SPIRAL_SCALE * Math.sqrt(idx + 1)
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
  }, [nodes])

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

      sizes[i] = 2.5 + Math.min(n.degree, 30) * 0.25
    }

    return { positions, colors, sizes, count }
  }, [visibleNodes])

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

  // Of all the points under the pointer, take the one closest to it rather than the first one hit.
  const pick = useCallback((e: ThreeEvent<PointerEvent | MouseEvent>) => {
    let best: { index: number; distance: number } | null = null
    for (const hit of e.intersections) {
      if (hit.index === undefined || hit.object !== e.eventObject) continue
      const distance = hit.distanceToRay ?? 0
      if (!best || distance < best.distance) best = { index: hit.index, distance }
    }
    return best ? visibleNodes[best.index] : undefined
  }, [visibleNodes])

  const handleClick = useCallback((e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (e.delta > 4) return
    const node = pick(e)
    if (node) onSelect(node.id === selectedId ? null : node.id)
  }, [pick, onSelect, selectedId])

  const handlePointerMove = useCallback((e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    if (e.pointerType === "touch") return
    setHoveredId(pick(e)?.id ?? null)
  }, [pick])

  const handlePointerOut = useCallback(() => {
    setHoveredId(null)
  }, [])

  useEffect(() => {
    document.body.style.cursor = hoveredId ? "pointer" : ""
    return () => { document.body.style.cursor = "" }
  }, [hoveredId])

  useEffect(() => {
    if (!nodeGeometry) return
    const attr = nodeGeometry.getAttribute("aHighlight") as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    for (let i = 0; i < visibleNodes.length; i++) {
      const id = visibleNodes[i].id
      if (id === selectedId) arr[i] = 3
      else if (connectedIds.has(id)) arr[i] = 2
      else arr[i] = selectedId ? 0.25 : 1
    }
    attr.needsUpdate = true
  }, [selectedId, connectedIds, visibleNodes, nodeGeometry])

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
      const val = selectedId !== null && (e.source === selectedId || e.target === selectedId) ? 1 : 0
      arr[i * 2] = val
      arr[i * 2 + 1] = val
    }
    attr.needsUpdate = true
  }, [selectedId, visibleEdges, nodeMap, edgeGeometry])

  // Written through the materials: R3F copies the uniforms prop, so changing the original object has no effect.
  useFrame(({ gl }) => {
    if (progress.current < 1) progress.current = reducedMotion ? 1 : Math.min(progress.current + 0.04, 1)
    const p = easeOutCubic(progress.current)
    if (nodeMaterial.current) {
      nodeMaterial.current.uniforms.uProgress.value = p
      nodeMaterial.current.uniforms.uPixelRatio.value = gl.getPixelRatio()
    }
    if (edgeMaterial.current) {
      edgeMaterial.current.uniforms.uProgress.value = p
      edgeMaterial.current.uniforms.uEdgeDensity.value = Math.max(0.08, 1.0 - visibleEdges.length / 2000)
    }
  })

  if (visibleNodes.length === 0) return null

  const labelled = [...new Set([selectedId, hoveredId])]
    .map((id) => (id ? nodeMap.get(id) : undefined))
    .filter((n): n is PositionedNode => n !== undefined)

  return (
    <>
      <points
        geometry={nodeGeometry}
        onClick={handleClick}
        onPointerMove={handlePointerMove}
        onPointerOut={handlePointerOut}
        frustumCulled={false}
      >
        <shaderMaterial
          ref={nodeMaterial}
          uniforms={nodeUniforms}
          vertexShader={NODE_VERTEX_SHADER}
          fragmentShader={NODE_FRAGMENT_SHADER}
          transparent
          depthWrite={false}
        />
      </points>

      {showEdges && edgeGeometry && (
        <lineSegments geometry={edgeGeometry} frustumCulled={false}>
          <shaderMaterial
            ref={edgeMaterial}
            uniforms={edgeUniforms}
            vertexShader={EDGE_VERTEX_SHADER}
            fragmentShader={EDGE_FRAGMENT_SHADER}
            transparent
            depthWrite={false}
          />
        </lineSegments>
      )}

      {labelled.map((n) => (
        <Html key={n.id} position={[n.x, n.y, n.z]} zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
          <div className="w-max max-w-60 -translate-x-1/2 translate-y-3 rounded-md border border-control bg-popover px-2.5 py-1.5 text-xs leading-snug text-text-primary">
            {n.label}
          </div>
        </Html>
      ))}
    </>
  )
}
