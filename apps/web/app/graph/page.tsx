"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { useRouter } from "next/navigation"
import { apiClient } from "@/lib/api"
import { CloseIcon, ArrowUpRightIcon, FocusIcon } from "@/components/ui/icons"
import { ErrorBoundary } from "@/components/error-boundary"

const GraphCanvas = dynamic(
  () => import("@/components/graph/GraphCanvas"),
  { ssr: false }
)

type PaperNode = {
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

type GraphStats = {
  totalNodes: number
  totalEdges: number
  paperCount: number
  conceptCount: number
  fieldCount: number
}

type ConnectedNode = {
  node: PaperNode
  relationship: string
}

export default function GraphHubPage() {
  const router = useRouter()
  const [selectedNode, setSelectedNode] = useState<PaperNode | null>(null)
  const [connectedNodes, setConnectedNodes] = useState<ConnectedNode[]>([])
  const [stats, setStats] = useState<GraphStats | null>(null)
  const [showEdges, setShowEdges] = useState(true)
  const [showClusters, setShowClusters] = useState(true)
  const [filterType, setFilterType] = useState<string>("all")
  const [autoRotateSpeed, setAutoRotateSpeed] = useState(0.6)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    apiClient.get("/api/graph/stats").then(setStats).catch(() => {})
  }, [])

  const handleNodeClick = (node: PaperNode) => {
    setSelectedNode(node)
    setConnectedNodes([])
  }

  const handleCloseSidebar = () => {
    setSelectedNode(null)
    setConnectedNodes([])
  }

  const handleFocusNode = () => {
    setSelectedNode(null)
    setTimeout(() => setSelectedNode(selectedNode), 50)
  }

  return (
    <div className="fixed inset-0 w-screen h-screen bg-bg-primary">
      <div className="absolute inset-0">
        <ErrorBoundary>
          <GraphCanvas 
            onNodeClick={handleNodeClick}
            showEdges={showEdges}
            showClusters={showClusters}
            filterType={filterType}
            autoRotate={true}
            autoRotateSpeed={autoRotateSpeed}
          />
        </ErrorBoundary>
      </div>

      {/* Top bar */}
      <div className="absolute top-5 left-8 z-10 flex items-center gap-4">
        <button
          onClick={() => router.push("/")}
          className="text-xs uppercase tracking-widest text-text-muted hover:text-text-primary transition-colors"
        >
          &larr; Home
        </button>
        <span className="font-serif text-sm text-text-muted tracking-wide">
          Knowledge Graph
        </span>
      </div>

      {/* Top right actions */}
      <div className="absolute top-5 right-8 z-10 flex items-center gap-3">
        {stats && (
          <span className="text-[10px] text-text-muted tracking-wider hidden md:block animate-pulse">
            {stats.totalNodes} nodes · {stats.totalEdges} edges · {stats.paperCount} papers · {stats.conceptCount} concepts
          </span>
        )}
        <button
          onClick={() => router.push("/search")}
          className="text-xs uppercase tracking-widest px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all"
        >
          Search
        </button>
        <button
          onClick={() => router.push("/notebooks")}
          className="text-xs uppercase tracking-widest px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all"
        >
          Notebooks
        </button>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3 px-4 py-2 bg-bg-primary/80 border border-border backdrop-blur-sm">
        <span className="text-[10px] uppercase tracking-widest text-text-muted mr-1">View</span>
        <button
          onClick={() => setShowEdges(!showEdges)}
          className={`text-[10px] uppercase tracking-wider px-2 py-1 border transition-all ${
            showEdges ? "border-text-muted/30 text-text-primary" : "border-transparent text-text-muted"
          }`}
        >
          Edges
        </button>
        <button
          onClick={() => setShowClusters(!showClusters)}
          className={`text-[10px] uppercase tracking-wider px-2 py-1 border transition-all ${
            showClusters ? "border-text-muted/30 text-text-primary" : "border-transparent text-text-muted"
          }`}
        >
          Clusters
        </button>
        <span className="w-px h-4 bg-border mx-1" />
        <div className="flex items-center gap-1.5">
          {[
            { key: "all", label: "All", color: "text-text-primary" },
            { key: "paper", label: "Papers", color: "text-[#C4956A]" },
            { key: "concept", label: "Concepts", color: "text-[#8A9A7B]" },
            { key: "field", label: "Fields", color: "text-[#7B9FA6]" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setFilterType(t.key)}
              className={`text-[10px] uppercase tracking-wider px-2 py-1 border transition-all ${
                filterType === t.key
                  ? "border-text-muted/30 text-text-primary"
                  : "border-transparent text-text-muted hover:border-border"
              } ${filterType === t.key ? t.color : ""}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="w-px h-4 bg-border mx-1" />
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-text-muted tracking-wider">Speed</span>
          <div className="flex gap-0.5">
            {[0.3, 0.6, 1.0, 1.5].map((s) => (
              <button
                key={s}
                onClick={() => setAutoRotateSpeed(s)}
                className={`text-[10px] uppercase tracking-wider px-1.5 py-0.5 border transition-all ${
                  autoRotateSpeed === s
                    ? "border-text-muted/30 text-text-primary"
                    : "border-transparent text-text-muted hover:border-border"
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Detail sidebar */}
      {selectedNode && (
        <>
          <div className="fixed inset-0 z-20" onClick={handleCloseSidebar} />
          <div className="absolute right-0 top-0 bottom-0 z-30 w-[380px] bg-bg-primary/95 border-l border-border p-6 flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="min-w-0 flex-1 mr-4">
                <h2 className="font-serif text-lg text-text-primary truncate">{selectedNode.label}</h2>
                <span className={`text-[10px] uppercase tracking-widest ${
                  selectedNode.type === "paper" ? "text-accent-warm" :
                  selectedNode.type === "concept" ? "text-accent-sage" :
                  "text-accent-dusty"
                }`}>
                  {selectedNode.type}
                </span>
              </div>
              <button onClick={handleCloseSidebar} className="p-1 text-text-muted hover:text-text-primary transition-colors shrink-0">
                <CloseIcon />
              </button>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-4 mb-5 text-[10px] text-text-muted uppercase tracking-widest">
              <span>{selectedNode.neighborCount} connections</span>
              <span>emphasis {Math.round(selectedNode.emphasis * 100)}%</span>
            </div>

            {/* Connections section */}
            <div className="mb-6">
              <h3 className="text-[10px] uppercase tracking-widest text-text-muted mb-2">Connected Nodes</h3>
              {connectedNodes.length === 0 && (
                <div className="border border-border bg-card p-4">
                  <p className="text-xs text-text-secondary">
                    {selectedNode.type === "paper"
                      ? "This paper connects to concepts and fields in the knowledge graph."
                      : `This ${selectedNode.type} node connects to related papers and research fields.`}
                  </p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-2 mt-auto">
              <button
                onClick={() => {
                  if (selectedNode.type === "paper") {
                    router.push(`/papers/${selectedNode.id}`)
                  } else {
                    router.push(`/search?q=${encodeURIComponent(selectedNode.label)}`)
                  }
                }}
                className="w-full flex items-center justify-between px-4 py-3 border border-border text-sm text-text-secondary hover:text-text-primary hover:border-text-muted/30 transition-all group"
              >
                <span>{selectedNode.type === "paper" ? "View Paper Details" : "Search Related Papers"}</span>
                <ArrowUpRightIcon className="text-text-muted group-hover:text-text-secondary" />
              </button>
              <button
                onClick={handleFocusNode}
                className="w-full flex items-center justify-between px-4 py-3 border border-border text-sm text-text-secondary hover:text-text-primary hover:border-text-muted/30 transition-all group"
              >
                <span>Focus on this Node</span>
                <FocusIcon className="text-text-muted group-hover:text-text-secondary" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
