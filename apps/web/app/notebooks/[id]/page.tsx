"use client"

import { useState, useEffect, useCallback } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useQuery, useMutation } from "convex/react"
import { api } from "../../../convex/_generated/api"
import type { Doc, Id } from "../../../convex/_generated/dataModel"
import { useConvexAvailable } from "@/components/convex-provider"
import { ErrorBoundary } from "@/components/error-boundary"
import { Bar, Page, StateMessage } from "@/components/page"
import { Button, buttonVariants } from "@/components/ui/button"
import { RichTextEditor } from "@/components/ui/rich-text-editor"
import { ResearchIntelligence } from "@/components/research/research-intelligence"
import { CollaborativeWorkspace } from "@/components/research/collaborative-workspace"
import { escapeHtml } from "@/lib/html"

export default function NotebookDetailPage() {
  const params = useParams() as { id: string }
  const available = useConvexAvailable()

  if (!available) return <NotebookMissing title="Notebooks are not set up here" />

  return (
    // Convex throws when the ID in the address is not a notebook ID at all.
    <ErrorBoundary key={params.id} fallback={<NotebookMissing title="This notebook does not exist" />}>
      <NotebookLoader id={params.id as Id<"notebooks">} />
    </ErrorBoundary>
  )
}

function NotebookMissing({ title }: { title: string }) {
  return (
    <Page>
      <BackLink />
      <h1 className="mb-6 font-serif text-[1.75rem] leading-tight">Notebook</h1>
      <StateMessage title={title} action={<Link href="/notebooks" className={buttonVariants({ variant: "outline" })}>All notebooks</Link>}>
        It may have been deleted, or the link may be incomplete.
      </StateMessage>
    </Page>
  )
}

function NotebookLoader({ id }: { id: Id<"notebooks"> }) {
  const notebook = useQuery(api.notebooks.get, { id })

  if (notebook === undefined) {
    return (
      <Page>
        <BackLink />
        <div role="status" aria-label="Loading notebook" className="max-w-[44rem]">
          <Bar className="h-8 w-2/3" />
          <Bar className="mt-10 h-4 w-full" />
          <Bar className="mt-3 h-4 w-4/5" />
        </div>
      </Page>
    )
  }
  if (notebook === null) return <NotebookMissing title="This notebook does not exist" />
  return <NotebookEditor key={notebook._id} notebook={notebook} />
}

function NotebookEditor({ notebook }: { notebook: Doc<"notebooks"> }) {
  const updateContent = useMutation(api.notebooks.updateContent)
  const [initial] = useState(() => notebook.content || `<h1>${escapeHtml(notebook.title)}</h1><p></p>`)
  const [content, setContent] = useState(initial)
  const [savedContent, setSavedContent] = useState(initial)
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "failed">("idle")
  const dirty = content !== savedContent

  const handleSave = useCallback(async () => {
    setStatus("saving")
    try {
      await updateContent({ id: notebook._id, content })
      setSavedContent(content)
      setStatus("saved")
    } catch {
      setStatus("failed")
    }
  }, [updateContent, notebook._id, content])

  useEffect(() => {
    document.title = `${notebook.title} | Mimir`
  }, [notebook.title])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault()
        if (dirty && status !== "saving") handleSave()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [dirty, status, handleSave])

  useEffect(() => {
    if (!dirty) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", onBeforeUnload)
    return () => window.removeEventListener("beforeunload", onBeforeUnload)
  }, [dirty])

  return (
    <Page>
      <h1 className="sr-only">{notebook.title}</h1>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <BackLink confirmLeave={dirty} />
        <div className="flex items-center gap-4">
          <CollaborativeWorkspace notebookId={notebook._id} />
          <span role="status" className={status === "failed" ? "text-sm text-accent-terracotta" : "text-sm text-text-muted"}>
            {status === "failed" ? "Not saved. Try again." : status === "saving" ? "" : dirty ? "Unsaved changes" : status === "saved" ? "Saved" : ""}
          </span>
          <Button onClick={handleSave} disabled={!dirty || status === "saving"} title="Ctrl S">
            {status === "saving" ? "Saving…" : "Save"}
          </Button>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <RichTextEditor content={initial} onChange={setContent} placeholder="Write your notes" label={`${notebook.title}, notes`} />
        <ResearchIntelligence content={content} />
      </div>
    </Page>
  )
}

function BackLink({ confirmLeave = false }: { confirmLeave?: boolean }) {
  return (
    <Link
      href="/notebooks"
      onClick={(e) => {
        if (confirmLeave && !window.confirm("Leave without saving your changes?")) e.preventDefault()
      }}
      className="inline-flex min-h-11 items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text-primary"
    >
      <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden />
      Notebooks
    </Link>
  )
}
