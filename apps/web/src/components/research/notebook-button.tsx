"use client"

import { useMutation } from "convex/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { api } from "../../../convex/_generated/api"
import { useConvexAvailable } from "@/components/convex-provider"
import { Button } from "@/components/ui/button"
import { createPaperNotebook } from "@/lib/paper-notebook"
import type { PaperSummary } from "@/lib/paper"

type Props = { paper: PaperSummary; variant?: "default" | "outline"; className?: string }

export function NotebookButton(props: Props) {
  // Without a Convex deployment there is nowhere to store a notebook.
  return useConvexAvailable() ? <ConnectedNotebookButton {...props} /> : null
}

function ConnectedNotebookButton({ paper, variant = "outline", className }: Props) {
  const router = useRouter()
  const getOrCreateWorkspace = useMutation(api.workspaces.getOrCreate)
  const createNotebook = useMutation(api.notebooks.create)
  const [status, setStatus] = useState<"idle" | "working" | "failed">("idle")

  const handleClick = async () => {
    setStatus("working")
    try {
      const workspaceId = await getOrCreateWorkspace()
      const id = await createPaperNotebook(paper, (title, content) => createNotebook({ title, content, workspaceId }))
      router.push(`/notebooks/${id}`)
    } catch {
      setStatus("failed")
    }
  }

  return (
    <>
      <Button variant={variant} className={className} disabled={status === "working"} onClick={handleClick}>
        {status === "working" ? "Writing summary…" : "Start notebook"}
      </Button>
      {status === "failed" && (
        <span role="alert" className="text-sm text-accent-terracotta">The notebook could not be created. Try again.</span>
      )}
    </>
  )
}
