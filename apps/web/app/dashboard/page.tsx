"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { useMemo, useState } from "react";
import { api } from "../../convex/_generated/api";
import { useConvexAvailable } from "@/components/convex-provider";
import { Bar, fieldClass, Page, PageHeader, StateMessage } from "@/components/page";
import { Button, buttonVariants } from "@/components/ui/button";
import { useWorkspaceId } from "@/hooks/use-workspace-id";
import { nodeHref, NODE_COLORS, useGraphData, type GraphState } from "@/lib/graph-data";
import { parseArxivId } from "@/lib/paper";
import { formatTime } from "@/lib/time";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/stores/workspace-store";

export default function Dashboard() {
  const { state: workspace } = useWorkspace();
  const { state, retry } = useGraphData();
  const activeWs = workspace.workspaces.find((w) => w.id === workspace.activeWorkspaceId);
  const sample = state.status === "ready" && state.data.source === "sample";

  return (
    <Page>
      <PageHeader
        title="Dashboard"
        description={
          activeWs
            ? `Workspace: ${activeWs.name}`
            : sample
              ? "Showing the bundled sample library: the live graph service is not available."
              : "What is in your graph, and where you left off."
        }
        actions={<Link href="/search" className={buttonVariants()}>Search papers</Link>}
      />

      {state.status === "error" ? (
        <StateMessage tone="error" title="The graph could not be loaded" action={<Button variant="outline" onClick={retry}>Try again</Button>} />
      ) : (
        <GraphCounts state={state} />
      )}

      <div className="mt-10 grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        {state.status !== "error" && <MostLinked state={state} />}
        <div className="space-y-10">
          <OpenPaper />
          <section>
            <SectionTitle title="Recent notebooks" href="/notebooks" />
            <RecentNotebooks />
          </section>
          {state.status !== "error" && <LargestFields state={state} />}
        </div>
      </div>
    </Page>
  );
}

function SectionTitle({ title, href, linkLabel = "View all" }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-4">
      <h2 className="text-base font-medium">{title}</h2>
      {href && (
        <Link href={href} className="text-sm text-text-muted underline-offset-4 hover:text-text-primary hover:underline">
          {linkLabel}<span className="sr-only">: {title}</span>
        </Link>
      )}
    </div>
  );
}

function GraphCounts({ state }: { state: GraphState }) {
  const cells = useMemo(() => {
    const count = (type: string) => (state.status === "ready" ? state.data.nodes.filter((n) => n.type === type).length : null);
    const concepts = count("concept");
    return [
      { label: "Papers", value: count("paper") },
      { label: "Links", value: state.status === "ready" ? state.data.edges.length : null },
      concepts ? { label: "Concepts", value: concepts } : { label: "Fields", value: count("field") },
    ];
  }, [state]);

  return (
    <dl className="grid grid-cols-3 divide-x divide-border rounded-md border border-border bg-card">
      {cells.map((c) => (
        <div key={c.label} className="px-4 py-4 md:px-6">
          <dt className="text-sm text-text-muted">{c.label}</dt>
          <dd className="mt-1 text-2xl tabular-nums">
            {c.value === null ? <Bar className="my-1 h-6 w-14" /> : c.value.toLocaleString("en")}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function MostLinked({ state }: { state: GraphState }) {
  const papers = useMemo(
    () =>
      state.status === "ready"
        ? state.data.nodes.filter((n) => n.type === "paper").sort((a, b) => b.degree - a.degree).slice(0, 8)
        : [],
    [state]
  );

  return (
    <section>
      <SectionTitle title="Most linked papers" href="/papers" />
      {state.status === "loading" && (
        <div role="status" aria-label="Loading papers">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="flex h-16 items-center border-t border-border"><Bar className="h-4 w-3/5" /></div>
          ))}
        </div>
      )}
      <ul>
        {papers.map((p) => (
          <li key={p.id} className="border-t border-border">
            <Link href={nodeHref(p)} className="group flex min-h-16 items-center justify-between gap-6 py-2.5">
              <span className="min-w-0">
                <span className="block text-sm font-medium leading-snug group-hover:text-accent-warm">{p.label}</span>
                {(p.field || p.year) && <span className="mt-0.5 block text-[13px] text-text-muted">{[p.field, p.year].filter(Boolean).join(" · ")}</span>}
              </span>
              <span className="shrink-0 text-sm tabular-nums text-text-primary">{p.degree} <span className="text-text-muted">links</span></span>
            </Link>
          </li>
        ))}
      </ul>
      {state.status === "ready" && papers.length === 0 && (
        <StateMessage title="No papers in the graph yet">Search for one and choose “Add to graph”.</StateMessage>
      )}
      {papers.length > 0 && (
        <Link href="/graph" className={cn(buttonVariants({ variant: "outline" }), "mt-4")}>See them in the graph</Link>
      )}
    </section>
  );
}

function LargestFields({ state }: { state: GraphState }) {
  const fields = useMemo(
    () =>
      state.status === "ready"
        ? state.data.nodes.filter((n) => n.type === "field").sort((a, b) => b.degree - a.degree).slice(0, 6)
        : [],
    [state]
  );
  if (fields.length === 0) return null;
  const max = fields[0].degree || 1;

  return (
    <section>
      <SectionTitle title="Largest fields" />
      <ul className="space-y-3">
        {fields.map((f) => (
          <li key={f.id}>
            <Link href={nodeHref(f)} className="group block text-sm">
              <span className="flex justify-between gap-4">
                <span className="text-text-secondary group-hover:text-text-primary">{f.label}</span>
                <span className="tabular-nums">{f.degree}</span>
              </span>
              <span aria-hidden className="mt-1.5 block h-1" style={{ width: `${(f.degree / max) * 100}%`, background: NODE_COLORS.field }} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function OpenPaper() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const open = (e: React.FormEvent) => {
    e.preventDefault();
    const term = value.trim();
    if (!term) return;
    const arxivId = parseArxivId(term);
    router.push(arxivId ? `/papers/${arxivId}` : `/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <section id="open">
      <h2 className="text-base font-medium">Open a paper</h2>
      <form onSubmit={open} className="mt-3">
        <label htmlFor="paper-id" className="mb-2 block text-sm text-text-secondary">arXiv ID, arXiv link or DOI</label>
        <div className="flex gap-2">
          <input
            id="paper-id"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="1706.03762"
            autoComplete="off"
            className={cn(fieldClass, "h-11 md:h-9")}
          />
          <Button type="submit" variant="outline" className="h-11 md:h-9" disabled={!value.trim()}>Open</Button>
        </div>
      </form>
    </section>
  );
}

function RecentNotebooks() {
  const available = useConvexAvailable();
  if (!available) return <p className="text-sm text-text-muted">Notebook storage is not set up on this deployment.</p>;
  return <ConnectedRecentNotebooks />;
}

function ConnectedRecentNotebooks() {
  const { workspaceId, status } = useWorkspaceId();
  const notebooks = useQuery(api.notebooks.list, workspaceId ? { workspaceId } : "skip");

  if (!notebooks) {
    return status === "slow" || status === "error" ? (
      <p className="text-sm text-accent-terracotta">Notebooks could not be reached.</p>
    ) : (
      <div role="status" aria-label="Loading notebooks" className="space-y-3 pt-2"><Bar className="h-4 w-4/5" /><Bar className="h-4 w-3/5" /></div>
    );
  }
  if (notebooks.length === 0) {
    return (
      <p className="text-sm leading-relaxed text-text-muted">
        None yet. <Link href="/notebooks" className="text-accent-warm underline underline-offset-4 hover:text-text-primary">Start a notebook</Link>
      </p>
    );
  }
  return (
    <ul>
      {[...notebooks].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 3).map((nb) => (
        <li key={nb._id} className="border-t border-border">
          <Link href={`/notebooks/${nb._id}`} className="group block py-2.5 text-sm">
            <span className="line-clamp-2 font-medium leading-snug group-hover:text-accent-warm">{nb.title}</span>
            <span className="mt-0.5 block text-[13px] text-text-muted">{formatTime(nb.updatedAt)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
