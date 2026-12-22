"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { Bar, fieldClass, Page, PageHeader, StateMessage } from "@/components/page"
import { Button, buttonVariants } from "@/components/ui/button"
import { nodeHref, useGraphData } from "@/lib/graph-data"
import { cn } from "@/lib/utils"

const PAGE_SIZE = 50

export default function PapersPage() {
  const { state, retry } = useGraphData()
  const [term, setTerm] = useState("")
  const [field, setField] = useState("")
  const [sort, setSort] = useState<"links" | "newest" | "title">("links")
  const [shown, setShown] = useState(PAGE_SIZE)

  const papers = useMemo(
    () => (state.status === "ready" ? state.data.nodes.filter((n) => n.type === "paper") : []),
    [state]
  )
  const fields = useMemo(() => [...new Set(papers.map((p) => p.field).filter((f): f is string => !!f))].sort(), [papers])
  const hasYears = papers.some((p) => p.year)

  const matches = useMemo(() => {
    const q = term.trim().toLowerCase()
    return papers
      .filter((p) => (!q || p.label.toLowerCase().includes(q)) && (!field || p.field === field))
      .sort((a, b) =>
        sort === "links" ? b.degree - a.degree : sort === "newest" ? (b.year ?? 0) - (a.year ?? 0) : a.label.localeCompare(b.label)
      )
  }, [papers, term, field, sort])

  const visible = matches.slice(0, shown)
  const columns = "sm:grid-cols-[minmax(0,1fr)_12rem_4rem_4rem]"

  return (
    <Page>
      <PageHeader
        title="Paper library"
        description={
          state.status === "ready"
            ? `${papers.length.toLocaleString("en")} papers in the graph.${state.data.source === "sample" ? " This is the bundled sample library: the live graph service is not available." : ""}`
            : "Every paper in the graph, as a list."
        }
        actions={<Link href="/graph" className={buttonVariants({ variant: "outline" })}>View as graph</Link>}
      />

      {state.status === "error" && (
        <StateMessage tone="error" title="The library could not be loaded" action={<Button variant="outline" onClick={retry}>Try again</Button>} />
      )}

      {state.status !== "error" && (
        <>
          <div className="mb-4 grid grid-cols-2 gap-2 sm:flex">
            <input
              type="search"
              value={term}
              onChange={(e) => { setTerm(e.target.value); setShown(PAGE_SIZE) }}
              placeholder="Filter by title"
              aria-label="Filter by title"
              className={cn(fieldClass, "col-span-2 h-11 sm:h-9 sm:max-w-xs")}
            />
            {fields.length > 0 && (
              <select
                value={field}
                onChange={(e) => { setField(e.target.value); setShown(PAGE_SIZE) }}
                aria-label="Field"
                className={cn(fieldClass, "h-11 sm:h-9 sm:w-52")}
              >
                <option value="">All fields</option>
                {fields.map((f) => <option key={f}>{f}</option>)}
              </select>
            )}
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort by" className={cn(fieldClass, "h-11 sm:h-9 sm:w-40")}>
              <option value="links">Most linked</option>
              {hasYears && <option value="newest">Newest</option>}
              <option value="title">Title</option>
            </select>
          </div>

          <div className={cn("hidden gap-4 border-b border-control pb-2 text-xs text-text-muted sm:grid", columns)}>
            <span>Title</span><span>Field</span><span className="text-right">Year</span><span className="text-right">Links</span>
          </div>

          {state.status === "loading" && (
            <div role="status" aria-label="Loading papers">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="flex h-14 items-center border-b border-border"><Bar className="h-4 w-2/3" /></div>
              ))}
            </div>
          )}

          <ul>
            {visible.map((p) => (
              <li key={p.id} className="border-b border-border">
                <Link
                  href={nodeHref(p)}
                  className={cn("group grid min-h-14 content-center items-center gap-x-4 gap-y-0.5 py-2.5 text-sm", columns)}
                >
                  <span className="font-medium leading-snug text-text-primary group-hover:text-accent-warm">{p.label}</span>
                  <span className="hidden text-text-secondary sm:block">{p.field ?? "–"}</span>
                  <span className="hidden text-right tabular-nums text-text-secondary sm:block">{p.year ?? "–"}</span>
                  <span className="hidden text-right tabular-nums text-text-primary sm:block">{p.degree}</span>
                  <span className="text-[13px] text-text-muted sm:hidden">
                    {[p.field, p.year, `${p.degree} ${p.degree === 1 ? "link" : "links"}`].filter(Boolean).join(" · ")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {state.status === "ready" && matches.length === 0 && (
            <StateMessage
              className="mt-4"
              title={papers.length ? "No paper matches these filters" : "The library is empty"}
              action={
                <>
                  {papers.length > 0 && <Button variant="outline" onClick={() => { setTerm(""); setField("") }}>Clear filters</Button>}
                  <Link href={`/search${term.trim() ? `?q=${encodeURIComponent(term.trim())}` : ""}`} className={buttonVariants()}>Search all papers</Link>
                </>
              }
            />
          )}

          {matches.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-text-muted">
              <span className="tabular-nums">1–{visible.length} of {matches.length.toLocaleString("en")}</span>
              {visible.length < matches.length && (
                <Button variant="outline" onClick={() => setShown((n) => n + PAGE_SIZE)}>Show more</Button>
              )}
            </div>
          )}
        </>
      )}
    </Page>
  )
}
