"use client"

import { useEffect, useRef, useState } from "react"
import { readNotes, writeNotes } from "@/lib/paper"
import { fieldClass } from "@/components/page"
import { cn } from "@/lib/utils"

/** Notes kept in this browser, one per paper, saved as you type. */
export function PaperNotes({ paperId, className }: { paperId: string; className?: string }) {
  const [notes, setNotes] = useState("")
  const [status, setStatus] = useState<"idle" | "saved" | "failed">("idle")
  const pending = useRef<string | null>(null)

  useEffect(() => {
    setNotes(readNotes(paperId))
    setStatus("idle")
    return () => {
      if (pending.current !== null) writeNotes(paperId, pending.current)
      pending.current = null
    }
  }, [paperId])

  useEffect(() => {
    if (pending.current === null) return
    const timer = setTimeout(() => {
      const ok = writeNotes(paperId, notes)
      pending.current = null
      setStatus(ok ? "saved" : "failed")
    }, 500)
    return () => clearTimeout(timer)
  }, [notes, paperId])

  const id = `notes-${paperId}`

  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-text-primary">My notes</label>
        <span role="status" className={cn("text-xs", status === "failed" ? "text-accent-terracotta" : "text-text-muted")}>
          {status === "saved" ? "Saved in this browser" : status === "failed" ? "Could not save: browser storage is full or blocked" : "Kept in this browser"}
        </span>
      </div>
      <textarea
        id={id}
        value={notes}
        onChange={(e) => {
          pending.current = e.target.value
          setNotes(e.target.value)
        }}
        rows={6}
        placeholder="What matters in this paper?"
        className={cn(fieldClass, "resize-y py-2.5 leading-relaxed")}
      />
    </div>
  )
}
