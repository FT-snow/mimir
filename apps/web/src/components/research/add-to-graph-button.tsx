"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { invalidateGraph } from "@/lib/graph-data"
import type { PaperSummary } from "@/lib/paper"

export function AddToGraphButton({ paper, className }: { paper: PaperSummary; className?: string }) {
  const [status, setStatus] = useState<"idle" | "adding" | "added" | "failed">("idle")

  const handleAdd = async () => {
    setStatus("adding")
    try {
      const res = await fetch("/api/seed/cognee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: paper.title,
          abstract: paper.abstract,
          authors: paper.authors,
          year: paper.year,
          citationCount: paper.citationCount,
        }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      invalidateGraph()
      setStatus("added")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <>
      <Button
        variant="outline"
        className={className}
        disabled={status === "adding" || status === "added" || !paper.abstract}
        title={paper.abstract ? undefined : "This paper has no abstract to add"}
        onClick={handleAdd}
      >
        {status === "adding" ? "Adding…" : status === "added" ? "Sent to graph" : "Add to graph"}
      </Button>
      {status === "failed" && (
        <span role="alert" className="text-sm text-accent-terracotta">The graph service did not accept this paper. Try again later.</span>
      )}
    </>
  )
}
