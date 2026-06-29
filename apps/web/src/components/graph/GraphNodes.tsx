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

const COLORS: Record<string, string> = {
  paper: "#C4956A",
  concept: "#8A9A7B",
  field: "#7B9FA6",
}

const TARGET_POSITIONS = new Map<string, [number, number, number]>()

const EDGE_COLOR = new THREE.Color("#C4956A")

const tempMid = new THREE.Vector3()

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

function EdgeTube({ source, target, weight, highlighted }: {
  source: THREE.Vector3; target: THREE.Vector3; weight: number; highlighted: boolean
}) {
  const ref = useRef<THREE.Mesh>(null)
  const geo = useMemo(() => {
    tempMid.addVectors(source, target).multiplyScalar(0.5)
    tempMid.y += 0.3
    const curve = new THREE.CatmullRomCurve3([source, tempMid.clone(), target])
    const radius = 0.015 + weight * 0.025
    return new THREE.TubeGeometry(curve, 6, radius, 4, false)
  }, [source, target, weight])

  const baseOpacity = 0.08 + weight * 0.12

  useFrame((state) => {
    if (!ref.current) return
    if (!highlighted) return
    const mat = ref.current.material as THREE.MeshBasicMaterial
    const pulse = 0.5 + Math.sin(state.clock.elapsedTime * 3) * 0.2
    mat.opacity = pulse
  })

  return (
    <mesh ref={ref} geometry={geo}>
      <meshBasicMaterial
        color={EDGE_COLOR}
        transparent
        opacity={0.08 + weight * 0.12}
        depthWrite={false}
      />
    </mesh>
  )
}

function NodeSphere({ node, degree, highlighted, connected, onClick, targetPos }: {
  node: GraphNode; degree: number; highlighted: boolean; connected: boolean; onClick: () => void
  targetPos: [number, number, number]
}) {
  const ref = useRef<THREE.Mesh>(null)
  const groupRef = useRef<THREE.Group>(null)
  const progress = useRef(0)
  const isHub = degree >= 4
  const baseRadius = 0.2 + (node.emphasis || 0) * 0.4
  const color = node.color || COLORS[node.type] || "#7A7A8A"
  const emissiveColor = useMemo(() => new THREE.Color(color), [color])

  useFrame((state) => {
    if (!groupRef.current || !ref.current) return

    if (progress.current < 1) {
      progress.current = Math.min(progress.current + 0.04, 1)
      const t = easeOutCubic(progress.current)
      groupRef.current.position.set(
        targetPos[0] * t,
        targetPos[1] * t,
        targetPos[2] * t,
      )
      return
    }

    if (highlighted || connected) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.15
      ref.current.scale.setScalar(s)
    } else if (ref.current.scale.x !== 1) {
      ref.current.scale.setScalar(1)
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <mesh
        ref={ref}
        onClick={(e) => { e.stopPropagation(); onClick() }}
        onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer" }}
        onPointerOut={() => { document.body.style.cursor = "default" }}
      >
        <sphereGeometry args={[baseRadius, 24, 24]} />
        <meshStandardMaterial
          color={color}
          emissive={emissiveColor}
          emissiveIntensity={highlighted ? 0.8 : (connected ? 0.4 : 0.12)}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      {(highlighted || connected) && (
        <>
          <Html center distanceFactor={4} style={{ pointerEvents: "none" }}>
            <div className="px-2 py-1 bg-black/90 border border-border text-[10px] text-text-primary whitespace-nowrap">
              {node.label}
              {isHub ? <span className="text-text-muted ml-1">({degree})</span> : ""}
            </div>
          </Html>
          <mesh>
            <sphereGeometry args={[baseRadius * 1.6, 16, 16]} />
            <meshBasicMaterial
              color={color}
              transparent
              opacity={0.08}
              depthWrite={false}
            />
          </mesh>
        </>
      )}
    </group>
  )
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

export default function GraphNodes({ onNodeClick, showEdges = true, showClusters = true, filterType = "all" }: {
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
    }).catch(() => { console.warn("Failed to fetch graph data"); })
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
      fx: undefined, fy: undefined, fz: undefined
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

    const result = simNodes.map((n: any, i: number) => ({
      ...nodes[i],
      x: n.x || 0,
      y: n.y || 0,
      z: n.z || 0,
    }))

    for (const n of result) {
      TARGET_POSITIONS.set(n.id, [n.x, n.y, n.z])
    }

    return result
  }, [nodes, edges])

  const nodeMap = useMemo(() => new Map(positionedNodes.map((n) => [n.id, n])), [positionedNodes])

  const edgeData = useMemo(() => {
    return edges
      .filter((e) => {
        if (filterType === "all") return true
        const s = nodeMap.get(e.source)
        const t = nodeMap.get(e.target)
        return s?.type === filterType || t?.type === filterType
      })
      .map((e) => {
        const s = nodeMap.get(e.source)
        const t = nodeMap.get(e.target)
        if (!s || !t) return null
        return {
          source: new THREE.Vector3(s.x, s.y, s.z),
          target: new THREE.Vector3(t.x, t.y, t.z),
          weight: e.weight,
          highlighted: highlightedId !== null && (e.source === highlightedId || e.target === highlightedId),
        }
      })
      .filter(Boolean) as { source: THREE.Vector3; target: THREE.Vector3; weight: number; highlighted: boolean }[]
  }, [edges, nodeMap, highlightedId, filterType])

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

  return (
    <>
      {showClusters && hullData.map((h, i) => (
        <ClusterHull key={i} nodePositions={h.positions} color={h.color} />
      ))}
      {showEdges && edgeData.map((ed, i) => (
        <EdgeTube key={i} source={ed.source} target={ed.target} weight={ed.weight} highlighted={ed.highlighted} />
      ))}
      {positionedNodes.filter(n => filterType === "all" || n.type === filterType).map((node) => {
        const pos = TARGET_POSITIONS.get(node.id)
        return (
          <NodeSphere
            key={node.id}
            node={node}
            degree={degreeMap.get(node.id) || 0}
            highlighted={highlightedId === node.id}
            connected={connectedIds.has(node.id)}
            onClick={() => handleNodeClick(node)}
            targetPos={pos || [node.x, node.y, node.z]}
          />
        )
      })}
    </>
  )
}
