"use client"

import dynamic from "next/dynamic"

interface GraphNode {
  id: string; label: string; type: string; x: number; y: number; z: number;
  size: number; color: string; emphasis: number; clusterId: number; neighborCount: number;
}

const GraphScene = dynamic(() => import("./GraphScene"), {
  ssr: false,
})

export default function GraphCanvas({ 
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
  return (
    <div className="w-full h-full">
      <GraphScene 
        onNodeClick={onNodeClick} 
        showEdges={showEdges}
        filterType={filterType}
        autoRotate={autoRotate}
        autoRotateSpeed={autoRotateSpeed}
        onReady={onReady}
      />
    </div>
  )
}
