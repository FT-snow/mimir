"use client"

import { Canvas, useThree } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing"
import { Suspense, useEffect } from "react"
import * as THREE from "three"
import type { GraphEdge, GraphNode } from "@/lib/graph-data"
import GraphNodes, { SPIRAL_SCALE } from "./GraphNodes"

export type GraphSceneProps = {
  nodes: GraphNode[]
  edges: GraphEdge[]
  selectedId: string | null
  onSelect: (id: string | null) => void
  showEdges?: boolean
  filterType?: string
  autoRotate?: boolean
  reducedMotion?: boolean
}

const FOV = 40
// Match the size of the details panel on the graph page.
const PANEL_WIDTH = 380
const PANEL_SHARE = 0.58
const VIEW_DIRECTION = new THREE.Vector3(0, 1.05, 1).normalize()

/** Places the camera so the whole spiral fits, whatever the number of nodes and the shape of the screen. */
function FitCamera({ nodeCount }: { nodeCount: number }) {
  const camera = useThree((s) => s.camera)
  const aspect = useThree((s) => s.size.width / s.size.height)
  const portrait = aspect < 1

  useEffect(() => {
    const radius = SPIRAL_SCALE * Math.sqrt(nodeCount) + 0.5
    const halfHeight = Math.tan(THREE.MathUtils.degToRad(FOV / 2))
    const distance = Math.min(70, radius / (halfHeight * Math.min(aspect, 1.2)))
    camera.position.copy(VIEW_DIRECTION).multiplyScalar(distance)
    camera.lookAt(0, 0, 0)
    // Only refit when the orientation changes, so resizing never throws away the reader's own view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [camera, nodeCount, portrait])

  return null
}

/** Slides the picture into the part of the canvas the details panel leaves free. */
function ClearPanel({ open }: { open: boolean }) {
  const camera = useThree((s) => s.camera)
  const { width, height } = useThree((s) => s.size)

  useEffect(() => {
    if (!open || !(camera instanceof THREE.PerspectiveCamera)) return
    const sideways = window.matchMedia("(min-width: 768px)").matches
    const x = sideways ? PANEL_WIDTH / 2 : 0
    const y = sideways ? 0 : height * (PANEL_SHARE / 2) - 40
    camera.setViewOffset(width, height, x, y, width, height)
    return () => camera.clearViewOffset()
  }, [camera, open, width, height])

  return null
}

export default function GraphScene({
  nodes,
  edges,
  selectedId,
  onSelect,
  showEdges = true,
  filterType = "all",
  autoRotate = false,
  reducedMotion = false,
}: GraphSceneProps) {
  return (
    <Canvas
      gl={{
        alpha: false,
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      dpr={[1, 2]}
      camera={{ position: [0, 16, 22], fov: FOV }}
      raycaster={{ params: { Points: { threshold: 0.35 } } as THREE.RaycasterParameters }}
      onPointerMissed={() => onSelect(null)}
      style={{ width: "100%", height: "100%", touchAction: "none" }}
      aria-label="3D graph of papers. The same papers are listed on the Paper library page."
      role="img"
    >
      <color attach="background" args={["#0C0B0A"]} />
      <FitCamera nodeCount={nodes.length} />
      <ClearPanel open={selectedId !== null} />

      <OrbitControls
        makeDefault
        autoRotate={autoRotate}
        autoRotateSpeed={1.5}
        enableDamping={!reducedMotion}
        dampingFactor={0.1}
        maxDistance={80}
        minDistance={4}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={0}
      />

      <Suspense fallback={null}>
        <GraphNodes
          nodes={nodes}
          edges={edges}
          selectedId={selectedId}
          onSelect={onSelect}
          showEdges={showEdges}
          filterType={filterType}
          reducedMotion={reducedMotion}
        />
      </Suspense>

      <EffectComposer>
        <Bloom luminanceThreshold={0.9} luminanceSmoothing={0.02} intensity={0.06} mipmapBlur />
        <Vignette offset={0.3} darkness={0.5} />
      </EffectComposer>
    </Canvas>
  )
}
