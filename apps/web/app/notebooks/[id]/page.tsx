"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { useQuery, useMutation } from "convex/react"
import { api } from "../../../convex/_generated/api"
import { Id } from "../../../convex/_generated/dataModel"
import { RichTextEditor } from "@/components/ui/rich-text-editor"
import { ResearchIntelligence } from "@/components/research/research-intelligence"
import { CollaborativeWorkspace } from "@/components/research/collaborative-workspace"

export default function NotebookDetailPage() {
  const params = useParams() as { id: string }
  const router = useRouter()
  const id = params.id as Id<"notebooks">
  const notebook = useQuery(api.notebooks.get, { id })
  const updateContent = useMutation(api.notebooks.updateContent)

  const [content, setContent] = useState("")
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (notebook) {
      setContent(notebook.content || `<h1>${notebook.title}</h1><p></p><p>Start writing...</p>`)
    }
  }, [notebook])

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateContent({ id, content })
      setSaving(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch {
      setSaving(false)
    }
  }

  if (notebook === undefined) {
    return (
      <div className="flex flex-col min-h-screen bg-bg-primary items-center justify-center">
        <div className="w-6 h-6 border border-accent-warm border-t-transparent animate-spin" />
      </div>
    )
  }

  if (notebook === null) {
    return (
      <div className="flex flex-col min-h-screen bg-bg-primary items-center justify-center text-text-muted">
        <p className="text-sm">Notebook not found</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary">
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-8 pt-8 pb-16">
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={() => router.push("/notebooks")}
                className="text-xs uppercase tracking-widest text-text-muted hover:text-text-primary transition-colors"
              >
                &larr; Back
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="text-xs uppercase tracking-widest px-4 py-2 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all disabled:opacity-40"
              >
                {saving ? "Saving..." : saved ? "Saved!" : "Save"}
              </button>
            </div>

            <CollaborativeWorkspace notebookId={id} />

            <RichTextEditor
              content={content}
              onChange={setContent}
              placeholder="Write your notes..."
            />
          </div>
        </div>
        <ResearchIntelligence
          notebookId={id as any}
          content={content}
        />
      </div>
    </div>
  )
}
