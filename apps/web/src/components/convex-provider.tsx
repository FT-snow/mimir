"use client"

import { ConvexProvider, ConvexReactClient } from "convex/react"
import { useState } from "react"

export function ConvexClientProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => {
    try {
      const url = process.env.NEXT_PUBLIC_CONVEX_URL
      if (!url) return null
      return new ConvexReactClient(url)
    } catch {
      return null
    }
  })

  if (!client) return <>{children}</>

  return <ConvexProvider client={client}>{children}</ConvexProvider>
}
