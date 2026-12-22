"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Bar, fieldClass, Page, PageHeader, StateMessage } from "@/components/page";
import { AddToGraphButton } from "@/components/research/add-to-graph-button";
import { NotebookButton } from "@/components/research/notebook-button";
import { PaperNotes } from "@/components/research/paper-notes";
import { Button, buttonVariants } from "@/components/ui/button";
import { byline, cachePaper, externalLinks, readableId } from "@/lib/paper";
import { cn } from "@/lib/utils";
import { useSearchStore, type SearchResult } from "@/stores/search-store";

const examples = ["graph neural networks", "protein structure prediction", "attention mechanisms", "gravitational waves"];

function PaperResult({ paper }: { paper: SearchResult }) {
  const [open, setOpen] = useState(false);
  const readId = readableId(paper);
  const links = externalLinks(paper);
  const detailId = `detail-${paper.id}`;

  return (
    <li className="border-b border-border py-6 first:pt-0">
      <h2 className="text-lg font-medium leading-snug">
        {readId ? (
          <Link href={`/papers/${encodeURIComponent(readId)}`} onClick={() => cachePaper(paper)} className="text-text-primary hover:text-accent-warm">
            {paper.title}
          </Link>
        ) : (
          paper.title
        )}
      </h2>
      <p className="mt-1 text-sm text-text-muted">{[byline(paper), paper.field].filter(Boolean).join(" · ")}</p>
      {paper.abstract ? (
        <p className={cn("mt-3 max-w-[75ch] text-sm leading-relaxed text-text-secondary", !open && "line-clamp-2")}>{paper.abstract}</p>
      ) : (
        <p className="mt-3 text-sm text-text-muted">No abstract available.</p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {readId && (
          <Link href={`/papers/${encodeURIComponent(readId)}`} onClick={() => cachePaper(paper)} className={buttonVariants({ variant: "outline" })}>
            Read
          </Link>
        )}
        <NotebookButton paper={paper} />
        <AddToGraphButton paper={paper} />
        <Button variant="ghost" aria-expanded={open} aria-controls={detailId} onClick={() => setOpen(!open)}>
          {open ? "Less" : "Abstract and notes"}
          <ChevronDown className={cn("transition-transform", open && "rotate-180")} strokeWidth={1.5} />
        </Button>
      </div>

      {open && (
        <div id={detailId} className="mt-5 max-w-[75ch]">
          {links.length > 0 && (
            <p className="mb-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="text-accent-warm underline underline-offset-4 hover:text-text-primary">
                  {l.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </p>
          )}
          <PaperNotes paperId={readId ?? paper.id} />
        </div>
      )}
    </li>
  );
}

function SearchContent() {
  const router = useRouter();
  const urlQuery = useSearchParams().get("q")?.trim() ?? "";
  const { query, results, isSearching, totalResults, error, searchPapers, loadMore } = useSearchStore();
  const [input, setInput] = useState(urlQuery);

  // The URL is the source of truth, so links from the graph, the palette and the back button all run a search.
  useEffect(() => {
    setInput(urlQuery);
    if (urlQuery && urlQuery !== useSearchStore.getState().query) searchPapers(urlQuery, 0);
  }, [urlQuery, searchPapers]);

  const submit = (term: string) => {
    const q = term.trim();
    if (!q) return;
    if (q === urlQuery) searchPapers(q, 0);
    else router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  const current = !!urlQuery && query === urlQuery;
  const loading = !!urlQuery && (!current || (isSearching && results.length === 0));

  return (
    <Page>
      <PageHeader title="Search papers" description="Semantic Scholar first, then arXiv, then the bundled library if neither answers." />
      <form role="search" onSubmit={(e) => { e.preventDefault(); submit(input); }} className="mb-8 flex gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-muted" strokeWidth={1.5} aria-hidden />
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Topic, title or method"
            aria-label="Search papers"
            enterKeyHint="search"
            className={cn(fieldClass, "h-11 pl-10 md:text-base")}
            autoFocus={!urlQuery}
          />
        </div>
        <Button type="submit" size="lg" disabled={!input.trim()}>Search</Button>
      </form>

      {!urlQuery && (
        <section>
          <h2 className="mb-3 text-sm font-medium">Try a topic</h2>
          <ul className="flex flex-wrap gap-2">
            {examples.map((t) => (
              <li key={t}>
                <Link href={`/search?q=${encodeURIComponent(t)}`} className={cn(buttonVariants({ variant: "outline" }), "h-11 md:h-9")}>{t}</Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-text-secondary">
            Have an arXiv ID already? <Link href="/dashboard#open" className="text-accent-warm underline underline-offset-4 hover:text-text-primary">Open it directly</Link>.
          </p>
        </section>
      )}

      {urlQuery && (
        <p role="status" className="mb-6 text-sm text-text-muted">
          {loading ? "Searching…" : error && results.length === 0 ? "" : `${totalResults.toLocaleString("en")} ${totalResults === 1 ? "result" : "results"} for “${urlQuery}”`}
        </p>
      )}

      {loading && (
        <div aria-hidden>
          {[1, 2, 3].map((i) => (
            <div key={i} className="border-b border-border py-6 first:pt-0">
              <Bar className="h-5 w-2/3" />
              <Bar className="mt-3 h-3.5 w-1/3" />
              <Bar className="mt-4 h-3.5 w-full max-w-[75ch]" />
              <Bar className="mt-2 h-3.5 w-4/5 max-w-[60ch]" />
            </div>
          ))}
        </div>
      )}

      {current && !loading && error && results.length === 0 && (
        <StateMessage tone="error" title="The search did not finish" action={<Button variant="outline" onClick={() => searchPapers(urlQuery, 0)}>Try again</Button>}>
          The paper sources may be busy. Wait a moment and try again.
        </StateMessage>
      )}

      {current && !loading && !error && results.length === 0 && (
        <StateMessage title={`No papers found for “${urlQuery}”`} action={<Link href="/papers" className={buttonVariants({ variant: "outline" })}>Browse the library</Link>}>
          Try fewer or more general words.
        </StateMessage>
      )}

      {current && results.length > 0 && (
        <>
          <ul>
            {results.map((paper) => <PaperResult key={paper.id} paper={paper} />)}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-text-muted">
            <span className="tabular-nums">1–{results.length.toLocaleString("en")} of {totalResults.toLocaleString("en")}</span>
            {results.length < totalResults && (
              <Button variant="outline" onClick={loadMore} disabled={isSearching}>{isSearching ? "Loading…" : "Show more"}</Button>
            )}
            {error && <span role="alert" className="text-accent-terracotta">More results could not be loaded.</span>}
          </div>
        </>
      )}
    </Page>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<Page><PageHeader title="Search papers" /></Page>}>
      <SearchContent />
    </Suspense>
  );
}
