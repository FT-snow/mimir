"use client"

import { ContradictionDetector } from "./contradiction-detector"
import { ResearchGapDetector } from "./research-gap-detector"

export function ResearchIntelligence({ content }: { content: string }) {
  return (
    <aside aria-label="Research checks" className="space-y-10 lg:sticky lg:top-[calc(var(--header)+2rem)] lg:max-h-[calc(100dvh-var(--header)-4rem)] lg:self-start lg:overflow-y-auto lg:p-1">
      <ContradictionDetector content={content} />
      <ResearchGapDetector content={content} />
    </aside>
  )
}
