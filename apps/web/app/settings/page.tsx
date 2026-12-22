"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useConvexAvailable } from "@/components/convex-provider";
import { fieldClass, Page, PageHeader } from "@/components/page";
import { Button } from "@/components/ui/button";
import { useGraphData } from "@/lib/graph-data";
import { countNotes } from "@/lib/paper";
import { cn } from "@/lib/utils";

const NAME_KEY = "mimir-guest-name";

export default function SettingsPage() {
  return (
    <Page>
      <PageHeader title="Settings" />
      <Section title="Your name" description="Shown to others who have the same notebook open. Kept in this browser.">
        <DisplayName />
      </Section>
      <Section title="Services" description="What this copy of Mimir is connected to.">
        <Services />
      </Section>
      <Section title="Paper notes" description="Notes on individual papers are kept in this browser only. Clearing its data removes them.">
        <NotesCount />
      </Section>
    </Page>
  );
}

function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-12">
      <div>
        <h2 className="text-base font-medium">{title}</h2>
        <p className="mt-1 text-sm leading-relaxed text-text-muted">{description}</p>
      </div>
      <div>{children}</div>
    </section>
  );
}

function DisplayName() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "saved" | "failed">("idle");

  useEffect(() => {
    try {
      setName(localStorage.getItem(NAME_KEY) ?? "");
    } catch {}
  }, []);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (name.trim()) localStorage.setItem(NAME_KEY, name.trim());
      else localStorage.removeItem(NAME_KEY);
      setStatus("saved");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={save}>
      <label htmlFor="display-name" className="mb-2 block text-sm font-medium">Display name</label>
      <div className="flex max-w-md gap-2">
        <input
          id="display-name"
          value={name}
          maxLength={40}
          onChange={(e) => { setName(e.target.value); setStatus("idle"); }}
          placeholder="Guest"
          autoComplete="nickname"
          className={cn(fieldClass, "h-11 md:h-9")}
        />
        <Button type="submit" className="h-11 md:h-9">Save</Button>
      </div>
      <p role="status" className={cn("mt-2 min-h-5 text-sm", status === "failed" ? "text-accent-terracotta" : "text-text-muted")}>
        {status === "saved" && "Saved. It applies to the next notebook you open."}
        {status === "failed" && "Could not save: browser storage is blocked."}
      </p>
    </form>
  );
}

function Services() {
  const { state } = useGraphData();
  const convex = useConvexAvailable();
  const graph =
    state.status === "loading"
      ? "Checking…"
      : state.status === "error"
        ? "Not reachable"
        : state.data.source === "live"
          ? `Connected, ${state.data.nodes.length.toLocaleString("en")} nodes`
          : "Not available, showing the sample library";

  const rows = [
    { name: "Knowledge graph", value: graph },
    { name: "Notebook storage", value: convex ? "Set up" : "Not set up" },
    { name: "Paper search", value: "Semantic Scholar and arXiv" },
    { name: "Assistant", value: "Checked when you ask a question" },
  ];

  return (
    <dl className="divide-y divide-border">
      {rows.map((r) => (
        <div key={r.name} className="flex flex-wrap justify-between gap-x-6 gap-y-0.5 py-3 text-sm first:pt-0">
          <dt className="text-text-primary">{r.name}</dt>
          <dd className="text-text-secondary">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function NotesCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => setCount(countNotes()), []);

  return (
    <p className="text-sm text-text-secondary">
      {count === null
        ? "Counting…"
        : count === 0
          ? "No paper notes yet. "
          : `Notes on ${count} ${count === 1 ? "paper" : "papers"}. `}
      <Link href="/papers" className="text-accent-warm underline underline-offset-4 hover:text-text-primary">Open the paper library</Link>
    </p>
  );
}
