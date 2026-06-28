"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { apiClient } from "@/lib/api";
import { useWorkspace } from "@/stores/workspace-store";

type Stats = {
  papersInGraph: number;
  conceptsMapped: number;
  aiReviews: number;
};

const statCards = [
  { label: "Papers in Graph", key: "papersInGraph" as const },
  { label: "Concepts Mapped", key: "conceptsMapped" as const },
  { label: "AI Reviews", key: "aiReviews" as const },
];

const actionCards = [
  { title: "Knowledge Graph", desc: "Explore connected papers and concepts in 3D.", path: "/graph" },
  { title: "Search Papers", desc: "Discover papers via Semantic Scholar.", path: "/search" },
  { title: "AI Assistant", desc: "Ask questions grounded in your graph.", path: "/ai" },
  { title: "Paper Library", desc: "Browse all imported papers.", path: "/papers" },
];

export default function Dashboard() {
  const router = useRouter();
  const { state } = useWorkspace();
  const [stats, setStats] = useState<Stats | null>(null);
  const [showImport, setShowImport] = useState(false);
  const [doi, setDoi] = useState("");

  useEffect(() => {
    apiClient.get("/api/stats").then(setStats).catch(() => {});
  }, []);

  const activeWs = state.workspaces.find((w) => w.id === state.activeWorkspaceId);

  const handleImport = async () => {
    if (!doi.trim()) return;
    try {
      await apiClient.post(`/api/graph/import?doi=${encodeURIComponent(doi.trim())}`, {});
      setDoi("");
      setShowImport(false);
      router.push("/graph");
    } catch {}
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-8 pt-8 pb-16">
          <div className="flex items-start justify-between mb-10">
            <div>
              <h1 className="font-serif text-3xl text-text-primary">
                Dashboard
              </h1>
              <p className="text-sm text-text-muted mt-1">
                {activeWs ? `Workspace: ${activeWs.name}` : "Transform papers into a living knowledge network"}
              </p>
            </div>
            <button
              onClick={() => setShowImport(!showImport)}
              className="text-xs uppercase tracking-widest px-4 py-2 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all"
            >
              + Import
            </button>
          </div>

          {showImport && (
            <div className="mb-10 p-5 border border-border bg-card">
              <label className="text-xs uppercase tracking-widest text-text-muted mb-3 block">
                Import by DOI or arXiv ID
              </label>
              <div className="flex gap-2">
                <input
                  autoFocus
                  value={doi}
                  onChange={(e) => setDoi(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") handleImport(); }}
                  placeholder="e.g. 10.48550/arXiv.1706.03762"
                  className="flex-1 h-10 px-3 bg-bg-primary border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-warm/50"
                />
                <button
                  onClick={handleImport}
                  className="px-4 h-10 border border-border text-text-secondary text-xs uppercase tracking-widest hover:text-text-primary hover:border-text-muted/30 transition-all"
                >
                  Import
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-3 mb-10">
            {statCards.map((stat) => (
              <div key={stat.label} className="border border-border bg-card p-5">
                <p className="font-serif text-3xl text-text-primary">
                  {stats?.[stat.key] ?? 0}
                </p>
                <p className="text-xs text-text-muted mt-1 uppercase tracking-widest">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {actionCards.map((card) => (
              <button
                key={card.title}
                onClick={() => router.push(card.path)}
                className="group text-left border border-border bg-card p-5 hover:border-text-muted/30 transition-all duration-300"
              >
                <h3 className="font-serif text-base text-text-primary group-hover:text-accent-warm transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
                  {card.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
