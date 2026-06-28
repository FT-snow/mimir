"use client";

import { useParams, useRouter } from "next/navigation";
import { useWorkspace } from "@/stores/workspace-store";

export default function WorkspacePage() {
  const params = useParams() as { id: string };
  const router = useRouter();
  const { state } = useWorkspace();
  const ws = state.workspaces.find((w) => w.id === params.id);

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-bg-primary">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-8 pt-8 pb-16">
          <button
            onClick={() => router.push("/dashboard")}
            className="text-xs uppercase tracking-widest text-text-muted hover:text-text-primary mb-6 transition-colors"
          >
            &larr; Back
          </button>

          <h1 className="font-serif text-3xl text-text-primary mb-8">
            {ws?.name ?? "Unknown Workspace"}
          </h1>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => router.push("/search")}
              className="border border-border bg-card p-5 hover:border-text-muted/30 transition-all text-left"
            >
              <h3 className="font-serif text-base text-text-primary mb-1">Papers</h3>
              <p className="text-sm text-text-muted">Search and manage papers in this workspace</p>
            </button>
            <button
              onClick={() => router.push("/graph")}
              className="border border-border bg-card p-5 hover:border-text-muted/30 transition-all text-left"
            >
              <h3 className="font-serif text-base text-text-primary mb-1">Knowledge Graph</h3>
              <p className="text-sm text-text-muted">Visualize connections between papers</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
