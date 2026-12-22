"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { ArrowRight, RotateCw, Search, Spline, X } from "lucide-react"
import { ErrorBoundary } from "@/components/error-boundary"
import { fieldClass, StateMessage } from "@/components/page"
import { Button, buttonVariants } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { NODE_COLORS, nodeHref, useGraphData, type GraphData, type GraphNode } from "@/lib/graph-data"
import { cn } from "@/lib/utils"

const GraphCanvas = dynamic(
  () => import("@/components/graph/GraphCanvas"),
  { ssr: false }
)

const TYPE_LABEL: Record<GraphNode["type"], string> = { paper: "Paper", concept: "Concept", field: "Field" }

const filters = [
  { key: "all", label: "All" },
  { key: "paper", label: "Papers" },
  { key: "concept", label: "Concepts" },
  { key: "field", label: "Fields" },
] as const

const plural = (n: number, word: string) => `${n.toLocaleString("en")} ${word}${n === 1 ? "" : "s"}`

export default function GraphHubPage() {
  const { state, retry } = useGraphData()

  return (
    <div className="fixed inset-x-0 bottom-(--tabs) top-(--header) bg-bg-primary">
      <h1 className="sr-only">Knowledge graph</h1>
      {state.status === "loading" && (
        <p role="status" className="flex h-full items-center justify-center text-sm text-text-secondary">
          Loading the graph…
        </p>
      )}
      {state.status === "error" && (
        <div className="mx-auto max-w-xl px-5 pt-16">
          <StateMessage
            tone="error"
            title="The graph could not be loaded"
            action={<Button variant="outline" onClick={retry}>Try again</Button>}
          >
            Check your connection. You can still search for papers.
          </StateMessage>
        </div>
      )}
      {state.status === "ready" && <GraphExplorer data={state.data} />}
    </div>
  )
}

function GraphExplorer({ data }: { data: GraphData }) {
  const reducedMotion = useReducedMotion()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showEdges, setShowEdges] = useState(true)
  const [filterType, setFilterType] = useState<string>("all")
  const [autoRotate, setAutoRotate] = useState(false)

  const byId = useMemo(() => new Map(data.nodes.map((n) => [n.id, n])), [data])
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: data.nodes.length }
    for (const n of data.nodes) c[n.type] = (c[n.type] ?? 0) + 1
    return c
  }, [data])
  const selected = selectedId ? byId.get(selectedId) : undefined

  const neighbours = useMemo(() => {
    if (!selectedId) return []
    const ids = new Set<string>()
    for (const e of data.edges) {
      if (e.source === selectedId) ids.add(e.target)
      else if (e.target === selectedId) ids.add(e.source)
    }
    return [...ids].map((id) => byId.get(id)).filter((n): n is GraphNode => !!n).sort((a, b) => b.degree - a.degree)
  }, [data, byId, selectedId])

  const select = (id: string | null) => {
    setSelectedId(id)
    const node = id ? byId.get(id) : undefined
    if (node && filterType !== "all" && node.type !== filterType) setFilterType("all")
  }

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null)
      // Space keeps its normal job while a button, link or field has focus.
      const focused = document.activeElement
      if (e.key === " " && (!focused || focused === document.body || focused.id === "content")) {
        e.preventDefault()
        setAutoRotate((v) => !v)
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  if (data.nodes.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-5 pt-16">
        <StateMessage
          title="The graph is empty"
          action={<Link href="/search" className={buttonVariants()}>Search papers</Link>}
        >
          Find a paper and choose “Add to graph”. It appears here with its links.
        </StateMessage>
      </div>
    )
  }

  return (
    <>
      <ErrorBoundary
        fallback={
          <div className="mx-auto max-w-xl px-5 pt-28">
            <StateMessage
              title="This browser cannot draw the 3D graph"
              action={<Link href="/papers" className={buttonVariants()}>Open the paper library</Link>}
            >
              The graph needs WebGL. The paper library lists the same papers and their link counts.
            </StateMessage>
          </div>
        }
      >
        <GraphCanvas
          nodes={data.nodes}
          edges={data.edges}
          selectedId={selectedId}
          onSelect={select}
          showEdges={showEdges}
          filterType={filterType}
          autoRotate={autoRotate}
          reducedMotion={reducedMotion}
        />
      </ErrorBoundary>

      <div className="absolute left-4 right-4 top-4 z-10 md:left-8 md:right-auto md:w-80">
        <NodeFinder nodes={data.nodes} onSelect={select} />
        <p className="mt-2 text-xs leading-relaxed text-text-secondary">
          {data.source === "sample" && "Sample library: "}
          {plural(counts.paper ?? 0, "paper")}, {plural(data.edges.length, "link")}
          {data.source === "sample" && ". The live graph service is not available."}
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center md:bottom-6">
        <div className="flex w-full items-center justify-between border-t border-border bg-bg-secondary px-2 md:w-auto md:gap-3 md:rounded-md md:border md:px-3">
          <div role="group" aria-label="Show" className="flex">
            {filters.map((t) => {
              const count = counts[t.key] ?? 0
              const active = filterType === t.key
              return (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={active}
                  disabled={count === 0}
                  title={count === 0 ? `This graph has no ${t.label.toLowerCase()}` : undefined}
                  onClick={() => setFilterType(t.key)}
                  className={cn(
                    "flex h-11 items-center gap-1.5 border-b-2 px-2 text-[13px] transition-colors disabled:hidden",
                    active ? "border-accent-warm text-text-primary" : "border-transparent text-text-muted hover:text-text-primary"
                  )}
                >
                  {t.key !== "all" && (
                    <span aria-hidden className="size-2 rounded-full" style={{ background: NODE_COLORS[t.key] }} />
                  )}
                  {t.label}
                  <span className="hidden tabular-nums text-text-muted md:inline">{count.toLocaleString("en")}</span>
                </button>
              )
            })}
          </div>
          <div className="flex">
            <ToggleButton pressed={showEdges} onClick={() => setShowEdges((v) => !v)} label="Links" icon={Spline} />
            <ToggleButton pressed={autoRotate} onClick={() => setAutoRotate((v) => !v)} label="Rotate" icon={RotateCw} title="Space bar" />
          </div>
        </div>
      </div>

      {selected && (
        <NodePanel
          key={selected.id}
          node={selected}
          neighbours={neighbours}
          onSelect={select}
          onClose={() => setSelectedId(null)}
        />
      )}
    </>
  )
}

function ToggleButton({
  pressed,
  onClick,
  label,
  icon: Icon,
  title,
}: {
  pressed: boolean
  onClick: () => void
  label: string
  icon: typeof Spline
  title?: string
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      title={title}
      className={cn(
        "flex h-11 items-center gap-1.5 border-b-2 px-2 text-[13px] transition-colors",
        pressed ? "border-accent-warm text-text-primary" : "border-transparent text-text-muted hover:text-text-primary"
      )}
    >
      <Icon className="size-3.5" strokeWidth={1.5} aria-hidden />
      {label}
    </button>
  )
}

function NodeFinder({ nodes, onSelect }: { nodes: GraphNode[]; onSelect: (id: string) => void }) {
  const [term, setTerm] = useState("")
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const matches = useMemo(() => {
    const q = term.trim().toLowerCase()
    if (!q) return []
    return nodes.filter((n) => n.label.toLowerCase().includes(q)).sort((a, b) => b.degree - a.degree).slice(0, 6)
  }, [nodes, term])

  const choose = (id: string) => {
    onSelect(id)
    setTerm("")
    setOpen(false)
    inputRef.current?.blur()
  }

  return (
    <form
      role="search"
      className="relative"
      onSubmit={(e) => {
        e.preventDefault()
        if (matches[0]) choose(matches[0].id)
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-muted" strokeWidth={1.5} aria-hidden />
      <input
        ref={inputRef}
        value={term}
        onChange={(e) => { setTerm(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        placeholder="Find a paper in the graph"
        aria-label="Find a paper in the graph"
        autoComplete="off"
        className={cn(fieldClass, "h-11 pl-9 md:h-10")}
      />
      {open && term.trim() && (
        <div className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-md border border-control bg-popover">
          {matches.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => choose(n.id)}
              className="flex min-h-11 w-full items-center gap-2.5 px-3 py-2 text-left text-sm text-text-primary hover:bg-surface focus-visible:bg-surface focus-visible:-outline-offset-2 md:min-h-9"
            >
              <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ background: NODE_COLORS[n.type] }} />
              <span className="line-clamp-2">{n.label}</span>
            </button>
          ))}
          {matches.length === 0 && (
            <Link
              href={`/search?q=${encodeURIComponent(term.trim())}`}
              className="block px-3 py-3 text-sm text-text-secondary hover:bg-surface"
            >
              Not in this graph. <span className="text-accent-warm underline underline-offset-4">Search all papers</span>
            </Link>
          )}
        </div>
      )}
    </form>
  )
}

function NodePanel({
  node,
  neighbours,
  onSelect,
  onClose,
}: {
  node: GraphNode
  neighbours: GraphNode[]
  onSelect: (id: string) => void
  onClose: () => void
}) {
  const href = nodeHref(node)

  return (
    <aside
      aria-label="Selected node"
      className="absolute inset-x-0 bottom-0 z-30 flex max-h-[58%] flex-col border-t border-control bg-bg-secondary duration-200 animate-in fade-in-0 slide-in-from-bottom-4 md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[380px] md:border-l md:border-t-0 md:slide-in-from-bottom-0 md:slide-in-from-right-4"
    >
      <div className="flex items-start gap-3 px-5 pb-4 pt-5">
        <div className="min-w-0 flex-1">
          <h2 className="font-serif text-lg leading-snug text-text-primary">{node.label}</h2>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-sm text-text-secondary">
            <span aria-hidden className="size-2 rounded-full" style={{ background: NODE_COLORS[node.type] }} />
            {[TYPE_LABEL[node.type], node.field, node.year, plural(neighbours.length, "link")].filter(Boolean).join(" · ")}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="-mr-2 -mt-2 flex size-11 shrink-0 items-center justify-center rounded-md text-text-muted transition-colors hover:text-text-primary"
        >
          <X className="size-4" strokeWidth={1.5} />
        </button>
      </div>

      <div className="px-5 pb-4">
        <Link
          href={href}
          className={cn(buttonVariants(), "h-10 w-full justify-between")}
        >
          {href.startsWith("/papers/") ? "Read this paper" : node.type === "paper" ? "Find this paper" : "Search papers on this topic"}
          <ArrowRight />
        </Link>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto border-t border-border px-5 py-4">
        <h3 className="mb-1 text-sm font-medium text-text-primary">Linked to</h3>
        {neighbours.length === 0 && <p className="text-sm text-text-muted">Nothing yet.</p>}
        <ul>
          {neighbours.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => onSelect(n.id)}
                className="flex min-h-11 w-full items-center gap-2.5 py-1.5 text-left text-sm leading-snug text-text-secondary transition-colors hover:text-text-primary md:min-h-9"
              >
                <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ background: NODE_COLORS[n.type] }} />
                <span className="line-clamp-2">{n.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
