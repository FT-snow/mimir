import { useMutation } from "convex/react"
import { useEffect, useState } from "react"
import { api } from "../../convex/_generated/api"
import { Id } from "../../convex/_generated/dataModel"

const SLOW_AFTER_MS = 8000

/** Resolves the notebook workspace. Convex queues calls while offline, so "slow" is how an unreachable backend shows up. */
export function useWorkspaceId() {
  const getOrCreateWorkspace = useMutation(api.workspaces.getOrCreate)
  const [workspaceId, setWorkspaceId] = useState<Id<"workspaces"> | null>(null)
  const [status, setStatus] = useState<"loading" | "slow" | "error" | "ready">("loading")

  useEffect(() => {
    let cancelled = false
    const timer = setTimeout(() => setStatus((s) => (s === "loading" ? "slow" : s)), SLOW_AFTER_MS)
    getOrCreateWorkspace()
      .then((id) => {
        if (cancelled) return
        setWorkspaceId(id)
        setStatus("ready")
      })
      .catch(() => {
        if (!cancelled) setStatus("error")
      })
      .finally(() => clearTimeout(timer))
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [getOrCreateWorkspace])

  return { workspaceId, status }
}
