"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Sparkles } from "@react-three/drei"
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing"
import { Suspense, useRef, useEffect } from "react"
import * as THREE from "three"
import GraphNodes from "./GraphNodes"

interface GraphNode {
  id: string; label: string; type: string; x: number; y: number; z: number;
  size: number; color: string; emphasis: number; clusterId: number; neighborCount: number;
}

export default function GraphScene({ 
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
  const controlsRef = useRef<any>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === " " && controlsRef.current) {
        e.preventDefault()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <div className="w-full h-full relative" style={{ background: "#0C0C15" }}>
      <Canvas
        gl={{
          alpha: false,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.8,
        }}
        camera={{ position: [0, 2, 14], fov: 45 }}
        style={{ width: "100%", height: "100%" }}
      >
        <PerspectiveCamera makeDefault position={[0, 2, 14]} fov={45} />
        
        <OrbitControls
          ref={controlsRef}
          makeDefault
          autoRotate={false}
          enableDamping
          dampingFactor={0.1}
          maxDistance={40}
          minDistance={2}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={0}
        />

        <Suspense fallback={null}>
          <Sparkles
            count={80}
            scale={[30, 30, 30]}
            size={0.1}
            speed={0.05}
            opacity={0.15}
            color="#FFFFFF"
          />
        </Suspense>

        <Suspense fallback={null}>
          <GraphNodes 
            onNodeClick={onNodeClick} 
            showEdges={showEdges}
            filterType={filterType}
            onReady={onReady}
          />
        </Suspense>

        <EffectComposer>
          <Bloom
            luminanceThreshold={0.35}
            luminanceSmoothing={0.04}
            intensity={0.25}
            mipmapBlur
          />
          <Vignette
            offset={0.3}
            darkness={0.6}
          />
        </EffectComposer>
      </Canvas>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 text-[9px] text-white/15 uppercase tracking-widest pointer-events-none">
        <span>Drag to orbit</span>
        <span className="w-px h-2 bg-white/10" />
        <span>Click to explore</span>
      </div>
    </div>
  )
}
