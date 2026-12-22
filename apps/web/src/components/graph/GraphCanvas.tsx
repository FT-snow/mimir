"use client"

import dynamic from "next/dynamic"
import type { GraphSceneProps } from "./GraphScene"

const GraphScene = dynamic(() => import("./GraphScene"), {
  ssr: false,
})

export default function GraphCanvas(props: GraphSceneProps) {
  return (
    <div className="h-full w-full">
      <GraphScene {...props} />
    </div>
  )
}
