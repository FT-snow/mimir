"use client"

import { useEffect, useRef, useCallback } from "react"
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
  const identity = useRef(getGuestIdentity())
  const updatePresence = useMutation(api.presence.updatePresence)
  const clearPresence = useMutation(api.presence.clearPresence)
  const presenceData = useQuery(api.presence.getPresence, {
    notebookId: notebookId as Id<"notebooks">,
  })

  const heartbeat = useCallback(async () => {
    try {
      await updatePresence({
        notebookId: notebookId as Id<"notebooks">,
        userId: identity.current.id,
        userName: identity.current.name,
        color: identity.current.color,
      })
    } catch {
      // silently fail
    }
  }, [notebookId, updatePresence])

  useEffect(() => {
    heartbeat()
    const interval = setInterval(heartbeat, 10000)
    return () => {
      clearInterval(interval)
      clearPresence({
        notebookId: notebookId as Id<"notebooks">,
        userId: identity.current.id,
      }).catch(() => {})
    }
  }, [heartbeat, clearPresence, notebookId])

  const others = (presenceData || []).filter((p) => p.userId !== identity.current.id)

  if (others.length === 0) return null

  return (
    <div className="flex items-center gap-1.5 mb-4">
      <span className="text-[10px] uppercase tracking-widest text-text-muted mr-1">Live</span>
      {others.map((user) => (
        <div
          key={user.userId}
          className="w-6 h-6 flex items-center justify-center text-[10px] font-medium text-white"
          style={{ backgroundColor: user.color }}
          title={user.userName}
        >
          {user.userName.slice(0, 2).toUpperCase()}
        </div>
      ))}
    </div>
  )
}
