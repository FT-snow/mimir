"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Sparkles } from "@react-three/drei"
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing"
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
  showClusters = true,
  filterType = "all",
  autoRotate = true,
  autoRotateSpeed = 0.6,
}: { 
  onNodeClick?: (node: GraphNode) => void
  showEdges?: boolean
  showClusters?: boolean
  filterType?: string
  autoRotate?: boolean
  autoRotateSpeed?: number
}) {
  const controlsRef = useRef<any>(null)
  const [mouseDown, setMouseDown] = useState(false)

  useEffect(() => {
    const onDown = () => setMouseDown(true)
    const onUp = () => {
      setMouseDown(false)
      if (controlsRef.current) {
        controlsRef.current.autoRotate = true
      }
    }
    window.addEventListener("mousedown", onDown)
    window.addEventListener("mouseup", onUp)
    return () => {
      window.removeEventListener("mousedown", onDown)
      window.removeEventListener("mouseup", onUp)
    }
  }, [])

  const handleStart = () => {
    if (controlsRef.current) controlsRef.current.autoRotate = false
  }
  const handleEnd = () => {
    if (controlsRef.current) controlsRef.current.autoRotate = true
  }

  return (
    <div className="w-full h-full relative" style={{ background: "radial-gradient(ellipse at center, #0F0E0D 0%, #0A0A0F 60%, #050508 100%)" }}>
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

        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.3} />
        <directionalLight position={[-5, -5, -5]} intensity={0.15} />

        <Suspense fallback={null}>
          <Sparkles
            count={300}
            scale={[50, 50, 50]}
            size={0.3}
            speed={0.15}
            opacity={0.12}
            color="#C4956A"
          />
        </Suspense>

        <Suspense fallback={null}>
          <GraphNodes 
            onNodeClick={onNodeClick} 
            showEdges={showEdges}
            showClusters={showClusters}
            filterType={filterType}
          />
        </Suspense>

        <EffectComposer>
          <Bloom
            luminanceThreshold={0.2}
            luminanceSmoothing={0.08}
            intensity={0.5}
            mipmapBlur
          />
          <ChromaticAberration
            offset={new THREE.Vector2(0.001, 0.001)}
          />
          <Vignette
            offset={0.35}
            darkness={0.85}
          />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
