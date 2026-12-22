"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { htmlToText } from "@/lib/html"

interface ContradictionResult {
  claim: string
  contradiction: string
  source: string
}

const AUTO_CHECK_AFTER_MS = 5000

export function ContradictionDetector({ content }: { content: string }) {
  const [results, setResults] = useState<ContradictionResult[]>([])
  const [status, setStatus] = useState<"idle" | "checking" | "done" | "failed">("idle")
  const lastContentRef = useRef(content)
  const requestRef = useRef(0)

  const checkContradictions = useCallback(async (html: string) => {
    const text = htmlToText(html)
    if (!text) return
    const request = ++requestRef.current
    setStatus("checking")
    try {
      const res = await fetch("/api/detect/contradictions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notebookContent: text }),
      })
      if (!res.ok) throw new Error("API error")
      const data = await res.json()
      if (request !== requestRef.current) return
      setResults(Array.isArray(data) ? data : data.contradictions ?? [])
      setStatus("done")
    } catch {
      if (request === requestRef.current) setStatus("failed")
    }
  }, [])

  // Checks itself once writing pauses. Opening a notebook is not an edit, so it does not trigger a check.
  useEffect(() => {
    if (content === lastContentRef.current) return
    const timer = setTimeout(() => {
      lastContentRef.current = content
      checkContradictions(content)
    }, AUTO_CHECK_AFTER_MS)
    return () => clearTimeout(timer)
  }, [content, checkContradictions])

  return (
    <section>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-medium">Contradictions</h2>
        <Button variant="outline" onClick={() => checkContradictions(content)} disabled={status === "checking"}>
          {status === "checking" ? "Checking…" : "Check now"}
        </Button>
      </div>
      <p role="status" className={`mt-2 text-sm leading-relaxed ${status === "failed" ? "text-accent-terracotta" : "text-text-muted"}`}>
        {status === "idle" && "Compares your notes with papers in the graph. Runs when you pause after an edit."}
        {status === "checking" && "Comparing your notes with papers in the graph."}
        {status === "failed" && "The check did not finish. Try again in a moment."}
        {status === "done" && (results.length ? `${results.length} to look at` : "None found in these notes.")}
      </p>
      {status !== "failed" && results.length > 0 && (
        <ul className="mt-4 space-y-5">
          {results.map((r, i) => (
            <li key={i} className="text-sm leading-relaxed">
              <p className="font-medium text-text-primary">“{r.claim}”</p>
              <p className="mt-1 text-text-secondary">{r.contradiction}</p>
              {r.source && <p className="mt-1 text-text-muted">Source: {r.source}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
