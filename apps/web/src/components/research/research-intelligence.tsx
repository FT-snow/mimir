"use client"

import { ContradictionDetector } from "./contradiction-detector"
import { ResearchGapDetector } from "./research-gap-detector"
import { CollaborativeWorkspace } from "./collaborative-workspace"

interface ResearchIntelligenceProps {
  notebookId: string
  content: string
}

export function ResearchIntelligence({ notebookId, content }: ResearchIntelligenceProps) {
  return (
    <div className="w-80 shrink-0 border-l border-border bg-card h-full overflow-y-auto p-4 flex flex-col gap-1">
      <div className="mb-4">
        <h2 className="font-serif text-sm text-text-primary mb-1">Research Intelligence</h2>
        <p className="text-[10px] text-text-muted">AI-powered analysis of your notebook</p>
      </div>

      <CollaborativeWorkspace notebookId={notebookId} />
      <ContradictionDetector content={content} />
      <ResearchGapDetector content={content} />
    </div>
  )
}
