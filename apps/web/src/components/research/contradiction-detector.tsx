"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { EditIcon, AlertIcon, CheckIcon } from "@/components/ui/icons"

interface ContradictionResult {
  claim: string
  contradiction: string
  source: string
}

export function ContradictionDetector({ content }: { content: string }) {
  const [results, setResults] = useState<ContradictionResult[]>([])
  const [message, setMessage] = useState<string | null>(null)
  const [checking, setChecking] = useState(false)
  const [checked, setChecked] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastContentRef = useRef("")

  const checkContradictions = useCallback(async (text: string) => {
    if (!text.trim()) return
    setChecking(true)
    setChecked(true)
    try {
      const res = await fetch("http://localhost:8000/api/detect/contradictions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notebookContent: text }),
      })
      if (!res.ok) throw new Error("API error")
      const data = await res.json()
      setResults(data.contradictions || [])
      setMessage(data.message || null)
    } catch {
      setMessage("Failed to check contradictions. Is the server running?")
    } finally {
      setChecking(false)
    }
  }, [])

  useEffect(() => {
    if (!content.trim()) return
    if (content === lastContentRef.current) return
    lastContentRef.current = content

    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      checkContradictions(content)
    }, 5000)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [content, checkContradictions])

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs uppercase tracking-widest text-text-muted">Contradiction Detector</h3>
        <button
          onClick={() => checkContradictions(content)}
          disabled={checking || !content.trim()}
          className="group flex items-center gap-1.5 text-[10px] uppercase tracking-wider px-2.5 py-1 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all disabled:opacity-40"
        >
          {checking ? (
            <>
              <span className="w-2.5 h-2.5 border border-accent-warm border-t-transparent animate-spin" />
              <span>Checking</span>
            </>
          ) : (
            <>
              <EditIcon className="text-text-muted group-hover:text-text-primary transition-colors" />
              <span>Check</span>
            </>
          )}
        </button>
      </div>

      {!checked && !checking && (
        <p className="text-xs text-text-muted">Edit notebook to auto-detect contradictions</p>
      )}

      {checking && (
        <div className="border border-border bg-bg-surface p-3">
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <span className="w-2.5 h-2.5 border border-accent-warm border-t-transparent animate-spin" />
            Scanning 136 knowledge graph papers for conflicting claims...
          </div>
        </div>
      )}

      {!checking && checked && message && !results.length && (
        <div className="border border-border bg-bg-surface p-3">
          <p className="text-xs text-text-muted">{message}</p>
        </div>
      )}

      {!checking && checked && results.length === 0 && !message && (
        <div className="border border-border bg-bg-surface p-3">
          <div className="flex items-center gap-2">
            <CheckIcon size={12} className="text-accent-sage" />
            <p className="text-xs text-accent-sage">No contradictions found</p>
          </div>
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-2">
          {results.map((r, i) => (
            <div key={i} className="border border-border bg-bg-surface overflow-hidden">
              <div className="flex items-center gap-2 px-3 py-2 bg-red-400/5 border-b border-border">
                <AlertIcon className="shrink-0 text-accent-warm" />
                <span className="text-[11px] text-text-primary font-medium leading-snug">"{r.claim}"</span>
              </div>
              <div className="px-3 py-2">
                <p className="text-[11px] text-text-muted leading-relaxed mb-1.5">{r.contradiction}</p>
                <p className="text-[10px] text-accent-warm/60 tracking-wide">{r.source}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
