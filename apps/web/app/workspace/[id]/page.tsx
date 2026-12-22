"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Bar, Page, PageHeader, StateMessage } from "@/components/page";
import { Button, buttonVariants } from "@/components/ui/button";
import { useWorkspace } from "@/stores/workspace-store";

const destinations = [
  { title: "Search papers", desc: "Find papers and add them to the graph.", href: "/search" },
  { title: "Knowledge graph", desc: "See how the papers link to each other.", href: "/graph" },
  { title: "Notebooks", desc: "Write up what you find.", href: "/notebooks" },
];

export default function WorkspacePage() {
  const params = useParams() as { id: string };
  const { state, fetchWorkspaces } = useWorkspace();
  const ws = state.workspaces.find((w) => w.id === params.id);

  if (state.isLoading) {
    return <Page><Bar className="h-8 w-64" /><span role="status" className="sr-only">Loading workspace</span></Page>;
  }

  if (!ws) {
    return (
      <Page>
        <PageHeader title="Workspace" />
        <StateMessage
          tone={state.error ? "error" : "neutral"}
          title={state.error ? "The workspace could not be loaded" : "This workspace does not exist"}
          action={
            <>
              {state.error && <Button variant="outline" onClick={fetchWorkspaces}>Try again</Button>}
              <Link href="/dashboard" className={buttonVariants({ variant: state.error ? "ghost" : "outline" })}>Go to dashboard</Link>
            </>
          }
        />
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader title={ws.name} />
      <ul className="max-w-2xl border-t border-border">
        {destinations.map((d) => (
          <li key={d.href} className="border-b border-border">
            <Link href={d.href} className="group flex items-center justify-between gap-6 py-4">
              <span>
                <span className="block font-medium group-hover:text-accent-warm">{d.title}</span>
                <span className="mt-0.5 block text-sm text-text-muted">{d.desc}</span>
              </span>
              <ArrowRight className="size-4 text-text-muted" strokeWidth={1.5} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
