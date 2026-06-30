"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Sparkles } from "@react-three/drei"
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing"
import { Suspense, useRef, useState, useEffect, useCallback } from "react"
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
  const [autoRotate, setAutoRotate] = useState(false)

  const toggleAutoRotate = useCallback(() => {
    setAutoRotate(prev => !prev)
  }, [])

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate
      controlsRef.current.autoRotateSpeed = 1.5
    }
  }, [autoRotate])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === " " && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault()
        toggleAutoRotate()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [toggleAutoRotate])

  return (
    <div className="w-full h-full relative" style={{ background: "#0C0C15" }}>
      <Canvas
        gl={{
          alpha: false,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        camera={{ position: [0, 4, 28], fov: 40 }}
        style={{ width: "100%", height: "100%" }}
      >
        <PerspectiveCamera makeDefault position={[0, 4, 28]} fov={40} />
        
        <OrbitControls
          ref={controlsRef}
          makeDefault
          autoRotate={autoRotate}
          autoRotateSpeed={1.5}
          enableDamping
          dampingFactor={0.1}
          maxDistance={60}
          minDistance={4}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={0}
        />

        <Suspense fallback={null}>
          <Sparkles
            count={60}
            scale={[40, 40, 40]}
            size={0.08}
            speed={0.03}
            opacity={0.1}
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
            luminanceThreshold={0.9}
            luminanceSmoothing={0.02}
            intensity={0.06}
            mipmapBlur
          />
          <Vignette
            offset={0.3}
            darkness={0.6}
          />
        </EffectComposer>
      </Canvas>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3 text-[9px] text-white/20 uppercase tracking-widest pointer-events-none">
        <span>Drag to orbit</span>
        <span className="w-px h-2 bg-white/10" />
        <span>Click to explore</span>
        <span className="w-px h-2 bg-white/10" />
        <span className={autoRotate ? "text-white/60" : ""}>Space to {autoRotate ? "stop" : "spin"}</span>
      </div>
    </div>
  )
}
