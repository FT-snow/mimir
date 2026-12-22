"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { htmlToText } from "@/lib/html"

export function ResearchGapDetector({ content }: { content: string }) {
  const [gaps, setGaps] = useState<string[]>([])
  const [status, setStatus] = useState<"idle" | "scanning" | "done" | "failed">("idle")

  const scanGaps = async () => {
    const text = htmlToText(content)
    if (!text) return
    setStatus("scanning")
    try {
      const res = await fetch("/api/detect/gaps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notebookContent: text }),
      })
      if (!res.ok) throw new Error("API error")
      const data = await res.json()
      setGaps(Array.isArray(data) ? data : data.gaps ?? [])
      setStatus("done")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <section>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-medium">Research gaps</h2>
        <Button variant="outline" onClick={scanGaps} disabled={status === "scanning"}>
          {status === "scanning" ? "Scanning…" : "Scan"}
        </Button>
      </div>
      <p role="status" className={`mt-2 text-sm leading-relaxed ${status === "failed" ? "text-accent-terracotta" : "text-text-muted"}`}>
        {status === "idle" && "Suggests directions your notes touch on that no paper in the graph covers."}
        {status === "scanning" && "Looking for directions no paper covers."}
        {status === "failed" && "The scan did not finish. Try again in a moment."}
        {status === "done" && (gaps.length ? "Choose one to search for it." : "None found in these notes.")}
      </p>
      {status !== "failed" && gaps.length > 0 && (
        <ul className="mt-3">
          {gaps.map((gap, i) => (
            <li key={i}>
              <Link
                href={`/search?q=${encodeURIComponent(gap)}`}
                className="group flex min-h-11 items-center justify-between gap-3 border-t border-border py-2 text-sm leading-snug text-text-secondary transition-colors hover:text-text-primary"
              >
                {gap}
                <ArrowRight className="size-4 shrink-0 text-text-muted group-hover:text-accent-warm" strokeWidth={1.5} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
