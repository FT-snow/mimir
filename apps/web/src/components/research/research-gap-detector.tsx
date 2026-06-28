"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { SearchIcon, ArrowUpRightIcon } from "@/components/ui/icons"

export function ResearchGapDetector({ content }: { content: string }) {
  const [gaps, setGaps] = useState<string[]>([])
  const [message, setMessage] = useState<string | null>(null)
  const [scanning, setScanning] = useState(false)
  const [scanned, setScanned] = useState(false)
  const router = useRouter()

  const scanGaps = async () => {
    if (!content.trim()) return
    setScanning(true)
    setScanned(true)
    try {
      const res = await fetch("http://localhost:8000/api/detect/gaps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notebookContent: content }),
      })
      if (!res.ok) throw new Error("API error")
      const data = await res.json()
      setGaps(data.gaps || [])
      setMessage(data.message || null)
    } catch {
      setMessage("Failed to scan. Is the server running?")
    } finally {
      setScanning(false)
    }
  }

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs uppercase tracking-widest text-text-muted">Research Gap Detector</h3>
        <button
          onClick={scanGaps}
          disabled={scanning || !content.trim()}
          className="group flex items-center gap-1.5 text-[10px] uppercase tracking-wider px-2.5 py-1 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all disabled:opacity-40"
        >
          {scanning ? (
            <>
              <span className="w-2.5 h-2.5 border border-accent-warm border-t-transparent animate-spin" />
              <span>Scanning</span>
            </>
          ) : (
            <>
              <SearchIcon className="text-text-muted group-hover:text-text-primary transition-colors" />
              <span>Scan</span>
            </>
          )}
        </button>
      </div>

      {!scanned && !scanning && (
        <p className="text-xs text-text-muted">Identify unexplored research directions</p>
      )}

      {scanning && (
        <div className="border border-border bg-bg-surface p-3">
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <span className="w-2.5 h-2.5 border border-accent-warm border-t-transparent animate-spin" />
            Analyzing knowledge graph for gaps...
          </div>
        </div>
      )}

      {!scanning && scanned && message && !gaps.length && (
        <div className="border border-border bg-bg-surface p-3">
          <p className="text-xs text-text-muted">{message}</p>
        </div>
      )}

      {gaps.length > 0 && (
        <div className="space-y-1.5">
          {gaps.map((gap, i) => (
            <button
              key={i}
              onClick={() => router.push(`/search?q=${encodeURIComponent(gap)}`)}
              className="group w-full flex items-center justify-between px-3 py-2 border border-border bg-bg-surface hover:border-accent-warm/30 hover:bg-accent-warm/[0.02] transition-all text-left"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] text-text-muted font-mono tabular-nums shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-xs text-text-secondary group-hover:text-text-primary transition-colors truncate">{gap}</span>
              </div>
              <ArrowUpRightIcon className="text-text-muted group-hover:text-accent-warm shrink-0 ml-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
