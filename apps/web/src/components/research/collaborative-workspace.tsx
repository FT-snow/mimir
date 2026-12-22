"use client"

import { useEffect, useState, useCallback } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "../../../convex/_generated/api"
import type { Id } from "../../../convex/_generated/dataModel"

const COLORS = ["#A67B6B", "#8A9A7B", "#7B9FA6", "#A67B9A", "#9A8A7B", "#7BA68A"]

function getGuestIdentity() {
  const key = "mimir-guest-id"
  const nameKey = "mimir-guest-name"
  const colorKey = "mimir-guest-color"
  let id = localStorage.getItem(key)
  let name = localStorage.getItem(nameKey)
  let color = localStorage.getItem(colorKey)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(key, id)
  }
  if (!name) {
    name = `Guest ${id.slice(0, 4)}`
    localStorage.setItem(nameKey, name)
  }
  if (!color) {
    color = COLORS[Math.floor(Math.random() * COLORS.length)]
    localStorage.setItem(colorKey, color)
  }
  return { id, name, color }
}

export function CollaborativeWorkspace({ notebookId }: { notebookId: string }) {
  const [identity] = useState(getGuestIdentity)
  const updatePresence = useMutation(api.presence.updatePresence)
  const clearPresence = useMutation(api.presence.clearPresence)
  const presenceData = useQuery(api.presence.getPresence, {
    notebookId: notebookId as Id<"notebooks">,
  })

  const heartbeat = useCallback(async () => {
    try {
      await updatePresence({
        notebookId: notebookId as Id<"notebooks">,
        userId: identity.id,
        userName: identity.name,
        color: identity.color,
      })
    } catch {
      // silently fail
    }
  }, [identity, notebookId, updatePresence])

  useEffect(() => {
    heartbeat()
    const interval = setInterval(heartbeat, 10000)
    return () => {
      clearInterval(interval)
      clearPresence({
        notebookId: notebookId as Id<"notebooks">,
        userId: identity.id,
      }).catch(() => {})
    }
  }, [heartbeat, clearPresence, identity, notebookId])

  const others = (presenceData || []).filter((p) => p.userId !== identity.id)

  if (others.length === 0) return null

  return (
    <div className="flex items-center gap-1.5">
      <span className="mr-1 text-sm text-text-muted">Also here</span>
      {others.map((user) => (
        <span
          key={user.userId}
          className="flex size-7 items-center justify-center rounded-full border text-xs font-medium text-text-primary"
          style={{ borderColor: user.color }}
          title={user.userName}
        >
          <span aria-hidden>{initials(user.userName)}</span>
          <span className="sr-only">{user.userName}</span>
        </span>
      ))}
    </div>
  )
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/)
  return (parts.length > 1 ? parts[0][0] + parts[1][0] : name.slice(0, 2)).toUpperCase()
}
