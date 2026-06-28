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
  return (
    <div className="w-full h-full">
      <GraphScene 
        onNodeClick={onNodeClick} 
        showEdges={showEdges}
        showClusters={showClusters}
        filterType={filterType}
        autoRotate={autoRotate}
        autoRotateSpeed={autoRotateSpeed}
      />
    </div>
  )
}
