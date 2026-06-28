"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Suspense, useEffect, useState } from "react";
import { Id } from "../../convex/_generated/dataModel";
import { CloseIcon, ArrowUpRightIcon } from "@/components/ui/icons";

const descriptions: Record<string, string> = {
  "Transformer Architecture Notes": "Notes covering transformer architecture including attention mechanisms, positional encodings, multi-head attention, and implementation details for GPT-style models.",
  "Literature Review: LLM Benchmarks": "A comprehensive review of LLM benchmarks including MMLU, HumanEval, GSM8K, and HELM with performance comparisons across major models.",
  "Research Ideas 2026": "Curated research ideas for 2026 including multi-modal architectures, efficient fine-tuning methods, and novel evaluation frameworks.",
};

function formatTime(ts: number) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs > 1 ? "s" : ""} ago`;
  const days = Math.floor(hrs / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

function NotebooksContent() {
  const router = useRouter();
  const searchParams = useSearchParams() || new URLSearchParams();
  const getOrCreateWorkspace = useMutation(api.workspaces.getOrCreate);
  const createNotebook = useMutation(api.notebooks.create);
  const updateContent = useMutation(api.notebooks.updateContent);
  const deleteNotebook = useMutation(api.notebooks.remove);
  const [workspaceId, setWorkspaceId] = useState<Id<"workspaces"> | null>(null);
  const notebooks = useQuery(api.notebooks.list, workspaceId ? { workspaceId } : "skip");
  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState("");
  const [creatingFromParams, setCreatingFromParams] = useState(false);
  const [summaryError, setSummaryError] = useState("");

  useEffect(() => {
    getOrCreateWorkspace().then(setWorkspaceId).catch(() => {});
  }, [getOrCreateWorkspace]);

  useEffect(() => {
    const titleParam = searchParams.get("title");
    if (titleParam && workspaceId && !creatingFromParams) {
      setCreatingFromParams(true);
      const abstract = searchParams.get("abstract") || "";
      const authors = searchParams.get("authors") || "";
      const year = searchParams.get("year") || "";
      const citations = searchParams.get("citations") || "";

      const baseContent = `<h1>${titleParam}</h1>
<p><strong>Authors:</strong> ${authors}</p>
<p><strong>Year:</strong> ${year} | <strong>Citations:</strong> ${citations}</p>
<hr/>
<p>${abstract}</p>`;

      createNotebook({ title: titleParam, content: baseContent, workspaceId })
        .then(async (id) => {
          try {
            const res = await fetch("http://localhost:8000/api/summary", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ title: titleParam, abstract, authors }),
            });
            if (res.ok) {
              const data = await res.json();
              const fullContent = `${baseContent}
<hr/>
<h2>AI Summary</h2>
<p>${data.summary.replace(/\n/g, "<br/>")}</p>`;
              await updateContent({ id, content: fullContent });
            }
          } catch (err) {
            setSummaryError("Failed to generate AI summary");
            setTimeout(() => setSummaryError(""), 4000);
          }
          router.replace(`/notebooks/${id}`);
        })
        .catch((err) => {
          setSummaryError("Failed to create notebook from params");
          setTimeout(() => setSummaryError(""), 4000);
          setCreatingFromParams(false);
        });
    }
  }, [searchParams, workspaceId, createNotebook, updateContent, router, creatingFromParams]);

  const handleCreate = async () => {
    if (!title.trim() || !workspaceId) return;
    await createNotebook({ title: title.trim(), workspaceId });
    setTitle("");
    setShowNew(false);
  };

  const handleDelete = async (id: Id<"notebooks">, e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteNotebook({ id });
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-8 pt-8 pb-16">
          <div className="flex items-center justify-between mb-8">
            <h1 className="font-serif text-3xl text-text-primary">
              Notebooks
            </h1>
            <button
              onClick={() => setShowNew(!showNew)}
              className="text-xs uppercase tracking-widest px-4 py-2 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all"
            >
              + New
            </button>
          </div>

          {showNew && (
            <div className="mb-8 p-5 border border-border bg-card">
              <div className="flex gap-2">
                <input
                  autoFocus
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") handleCreate(); if (e.key === "Escape") { setShowNew(false); setTitle(""); } }}
                  placeholder="Notebook title..."
                  className="flex-1 h-10 px-3 bg-bg-primary border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-warm/50"
                />
                <button
                  onClick={handleCreate}
                  className="px-4 h-10 border border-border text-text-secondary text-xs uppercase tracking-widest hover:text-text-primary hover:border-text-muted/30 transition-all"
                >
                  Create
                </button>
              </div>
            </div>
          )}

          {summaryError && (
            <p className="text-[10px] text-accent-warm text-center mb-3">{summaryError}</p>
          )}
          {creatingFromParams && (
            <div className="text-center py-16 text-text-muted">
              <div className="w-6 h-6 border border-accent-warm border-t-transparent animate-spin mx-auto mb-3" />
              <p className="text-sm">Creating notebook...</p>
            </div>
          )}

          {notebooks === undefined && !creatingFromParams && (
            <div className="grid grid-cols-2 gap-3">
              {[1, 2].map((i) => (
                <div key={i} className="border border-border bg-card p-5 animate-pulse">
                  <div className="h-4 bg-surface rounded w-3/4 mb-3" />
                  <div className="h-3 bg-surface rounded w-1/2" />
                </div>
              ))}
            </div>
          )}

          {notebooks && notebooks.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              {notebooks.map((nb) => (
                <div
                  key={nb._id}
                  className="group border border-border bg-card p-5 cursor-pointer hover:border-text-muted/30 transition-all duration-300"
                  onClick={() => router.push(`/notebooks/${nb._id}`)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-base text-text-primary mb-1">{nb.title}</h3>
                      <p className="text-xs text-text-muted">Updated {formatTime(nb.updatedAt)}</p>
                      <p className="text-sm text-text-secondary mt-2 line-clamp-2 leading-relaxed">
                        {descriptions[nb.title] || (nb.content ? nb.content.replace(/<[^>]+>/g, "").slice(0, 120) + "..." : "Start writing your notes...")}
                      </p>
                    </div>
                    <button
                      onClick={(e) => handleDelete(nb._id, e)}
                      className="p-1 text-text-muted hover:text-accent-terracotta opacity-0 group-hover:opacity-100 transition-all shrink-0"
                      title="Delete notebook"
                    >
                      <CloseIcon />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {notebooks && notebooks.length === 0 && (
            <div className="text-center py-16 text-text-muted">
              <p className="text-sm">No notebooks yet. Click &quot;+ New&quot; to create one.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function NotebooksPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col min-h-screen bg-bg-primary items-center justify-center">
        <div className="w-6 h-6 border border-accent-warm border-t-transparent animate-spin" />
      </div>
    }>
      <NotebooksContent />
    </Suspense>
  );
}
