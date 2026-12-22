"use client"

import { ConvexProvider, ConvexReactClient } from "convex/react"
import { createContext, useContext, useState } from "react"

const ConvexAvailable = createContext(false)

/** False when no Convex URL is configured. Convex hooks throw in that case, so check before rendering them. */
export function useConvexAvailable() {
  return useContext(ConvexAvailable)
}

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

  return (
    <ConvexAvailable value={true}>
      <ConvexProvider client={client}>{children}</ConvexProvider>
    </ConvexAvailable>
  )
}
