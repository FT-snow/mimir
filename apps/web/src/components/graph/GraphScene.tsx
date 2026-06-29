"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Sparkles } from "@react-three/drei"
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing"
import { Suspense, useState, useRef, useEffect } from "react"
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
  autoRotate = true,
  autoRotateSpeed = 0.6,
  onReady,
}: { 
  onNodeClick?: (node: GraphNode) => void
  showEdges?: boolean
  filterType?: string
  autoRotate?: boolean
  autoRotateSpeed?: number
  onReady?: () => void
}) {
  const controlsRef = useRef<any>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === " " && controlsRef.current) {
        e.preventDefault()
        controlsRef.current.autoRotate = !controlsRef.current.autoRotate
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const handleStart = () => {
    if (controlsRef.current) controlsRef.current.autoRotate = false
  }
  const handleEnd = () => {
    if (controlsRef.current) controlsRef.current.autoRotate = true
  }

  return (
    <div className="w-full h-full relative" style={{ background: "radial-gradient(ellipse at 50% 40%, #14120E 0%, #0A0A0F 50%, #040408 100%)" }}>
      <Canvas
        gl={{
          alpha: false,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        camera={{ position: [0, 2, 14], fov: 45 }}
        style={{ width: "100%", height: "100%" }}
      >
        <PerspectiveCamera makeDefault position={[0, 2, 14]} fov={45} />
        
        <OrbitControls
          ref={controlsRef}
          makeDefault
          autoRotate={autoRotate}
          autoRotateSpeed={autoRotateSpeed}
          enableDamping
          dampingFactor={0.08}
          maxDistance={40}
          minDistance={3}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={0}
          onStart={handleStart}
          onEnd={handleEnd}
        />

        <Suspense fallback={null}>
          <Sparkles
            count={500}
            scale={[60, 60, 60]}
            size={0.4}
            speed={0.2}
            opacity={0.2}
            color="#C4956A"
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
            luminanceThreshold={0.08}
            luminanceSmoothing={0.06}
            intensity={0.9}
            mipmapBlur
          />
          <Vignette
            offset={0.35}
            darkness={0.85}
          />
        </EffectComposer>
      </Canvas>

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 text-[9px] text-white/20 uppercase tracking-widest pointer-events-none">
        <span>Click node to explore</span>
        <span className="w-px h-2.5 bg-white/10" />
        <span>Space to toggle rotate</span>
      </div>
    </div>
  )
}
