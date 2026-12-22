"use client"

import { useState, useEffect, useCallback } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ChevronDown } from "lucide-react"
import { Bar, Page, StateMessage } from "@/components/page"
import { AddToGraphButton } from "@/components/research/add-to-graph-button"
import { NotebookButton } from "@/components/research/notebook-button"
import { PaperNotes } from "@/components/research/paper-notes"
import { Button, buttonVariants } from "@/components/ui/button"
import { byline, externalLinks, readCachedPaper, type PaperSummary } from "@/lib/paper"
import { cn } from "@/lib/utils"

type PaperContent = PaperSummary & {
  sections: { heading: string; body: string }[]
  citations: { text: string }[]
}

type LoadState = "loading" | "ready" | "missing" | "failed"

const sectionId = (index: number) => `section-${index}`

function normalise(id: string, data: Partial<PaperContent>, cached: PaperSummary | null): PaperContent {
  const abstract = data.abstract || cached?.abstract || ""
  return {
    id,
    title: data.title || cached?.title || `arXiv ${id}`,
    authors: data.authors ?? cached?.authors ?? [],
    year: data.year ?? cached?.year,
    abstract,
    field: data.field ?? cached?.field,
    citationCount: data.citationCount ?? cached?.citationCount,
    doi: data.doi ?? cached?.doi,
    sections: (data.sections ?? []).filter((s) => s.body && s.body !== abstract && s.heading !== "Abstract"),
    citations: data.citations ?? [],
  }
}

export default function PaperDetailPage() {
  const params = useParams() as { id: string }
  const paperId = decodeURIComponent(params.id)

  const [paper, setPaper] = useState<PaperContent | null>(null)
  const [state, setState] = useState<LoadState>("loading")

  const load = useCallback(() => {
    let cancelled = false
    const cached = readCachedPaper(paperId)

    fetch(`/api/papers/${encodeURIComponent(paperId)}`)
      .then(async (res) => {
        if (cancelled) return
        if (!res.ok) {
          setState(res.status === 404 ? "missing" : "failed")
          return
        }
        const data = await res.json()
        if (cancelled) return
        setPaper(normalise(paperId, data, cached))
        setState("ready")
      })
      .catch(() => {
        if (!cancelled) setState("failed")
      })

    return () => { cancelled = true }
  }, [paperId])

  useEffect(() => {
    // Coming from search, the title and abstract are already known: show them while the full text loads.
    const cached = readCachedPaper(paperId)
    setPaper(cached ? normalise(paperId, {}, cached) : null)
    setState("loading")
    return load()
  }, [paperId, load])

  useEffect(() => {
    if (paper) document.title = `${paper.title} | Mimir`
  }, [paper])

  if (!paper) {
    return (
      <Page>
        <BackLink />
        {state === "loading" ? (
          <div role="status" aria-label="Loading paper" className="max-w-[44rem]">
            <Bar className="h-8 w-4/5" />
            <Bar className="mt-4 h-4 w-1/2" />
            <Bar className="mt-12 h-4 w-full" />
            <Bar className="mt-3 h-4 w-full" />
            <Bar className="mt-3 h-4 w-3/5" />
          </div>
        ) : (
          <>
            <h1 className="mb-6 font-serif text-[1.75rem] leading-tight">{state === "missing" ? "Paper not found" : "Paper unavailable"}</h1>
            <StateMessage
              tone={state === "failed" ? "error" : "neutral"}
              title={state === "missing" ? `There is no readable text for “${paperId}”` : "The paper could not be loaded"}
              action={
                <>
                  {state === "failed" && (
                    <Button variant="outline" onClick={() => { setState("loading"); load() }}>Try again</Button>
                  )}
                  <Link href="/search" className={buttonVariants()}>Search papers</Link>
                </>
              }
            >
              {state === "missing"
                ? "Mimir can open arXiv papers and the papers in its library. Others can be read on their publisher’s site."
                : "arXiv may be slow or unreachable."}
            </StateMessage>
          </>
        )}
      </Page>
    )
  }

  const links = externalLinks(paper)
  const outline = [
    ...(paper.abstract ? [{ id: "abstract", label: "Abstract" }] : []),
    ...paper.sections.map((s, i) => ({ id: sectionId(i), label: s.heading || `Part ${i + 1}` })),
    ...(paper.citations.length ? [{ id: "references", label: `References (${paper.citations.length})` }] : []),
  ]

  return (
    <Page>
      <BackLink />
      <header className="mb-10 max-w-[52rem]">
        <h1 className="font-serif text-[1.75rem] leading-tight text-text-primary md:text-[2rem]">{paper.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{byline(paper, Infinity)}</p>
        {paper.field && <p className="mt-1 text-sm text-text-muted">{paper.field}</p>}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <NotebookButton paper={paper} variant="default" />
          <AddToGraphButton paper={paper} />
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "ghost" })}>
              {l.label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,44rem)_minmax(0,1fr)] lg:gap-14">
        <article className="min-w-0">
          {paper.abstract && (
            <section id="abstract">
              <h2 className="mb-2 font-serif text-xl">Abstract</h2>
              <p className="text-base leading-relaxed text-text-secondary">{paper.abstract}</p>
            </section>
          )}

          {state === "loading" && <p role="status" className="mt-8 text-sm text-text-muted">Loading the full text…</p>}
          {state === "failed" && (
            <StateMessage className="mt-8" tone="error" title="The full text could not be loaded" action={
              <Button variant="outline" onClick={() => { setState("loading"); load() }}>Try again</Button>
            } />
          )}
          {state !== "loading" && state !== "failed" && paper.sections.length === 0 && (
            <p className="mt-6 text-sm text-text-muted">
              {links.length ? "Only the abstract is available here. Use the links above for the full text." : "Only the abstract is available for this paper."}
            </p>
          )}

          <div className="mt-8">
            {paper.sections.map((section, i) => (
              <Disclosure key={i} id={sectionId(i)} title={section.heading || `Part ${i + 1}`} defaultOpen={i === 0}>
                <p className="whitespace-pre-line text-base leading-relaxed text-text-secondary">{section.body}</p>
              </Disclosure>
            ))}
            {paper.citations.length > 0 && (
              <Disclosure id="references" title={`References (${paper.citations.length})`}>
                <ul className="space-y-3">
                  {paper.citations.map((cit, i) => (
                    <li key={i} className="text-sm leading-relaxed text-text-secondary">{cit.text}</li>
                  ))}
                </ul>
              </Disclosure>
            )}
          </div>
        </article>

        <aside className="lg:sticky lg:top-[calc(var(--header)+2rem)] lg:max-h-[calc(100dvh-var(--header)-4rem)] lg:self-start lg:overflow-y-auto lg:p-1">
          <PaperNotes paperId={paperId} />
          {outline.length > 2 && (
            <nav aria-label="Contents" className="mt-8 hidden lg:block">
              <h2 className="mb-2 text-sm font-medium">Contents</h2>
              <ul>
                {outline.map((o) => (
                  <li key={o.id}>
                    <a
                      href={`#${o.id}`}
                      onClick={() => {
                        const el = document.getElementById(o.id)
                        if (el instanceof HTMLDetailsElement) el.open = true
                      }}
                      className="block py-1 text-sm leading-snug text-text-muted transition-colors hover:text-text-primary"
                    >
                      {o.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>
    </Page>
  )
}

function BackLink() {
  return (
    <Link href="/papers" className="mb-6 inline-flex min-h-11 items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text-primary md:min-h-0">
      <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden />
      Paper library
    </Link>
  )
}

function Disclosure({ id, title, defaultOpen, children }: { id: string; title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  return (
    <details id={id} open={defaultOpen} className="group border-t border-border last:border-b">
      <summary className="flex min-h-12 list-none items-center justify-between gap-4 py-2 [&::-webkit-details-marker]:hidden">
        <h2 className="font-serif text-lg leading-snug group-hover:text-accent-warm">{title}</h2>
        <ChevronDown className={cn("size-4 shrink-0 text-text-muted transition-transform group-open:rotate-180")} strokeWidth={1.5} aria-hidden />
      </summary>
      <div className="pb-6 pt-1">{children}</div>
    </details>
  )
}
