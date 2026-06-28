"use client";

import { useSearchStore } from "@/stores/search-store";
import { BookOpen, ExternalLink, Clock, Quote } from "lucide-react";
import { DotPattern } from "@/components/ui/dot-pattern";

export function SearchResults() {
  const { results, isSearching, totalResults } = useSearchStore();

  if (isSearching) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-bg-surface border border-border rounded-sm p-4 animate-pulse">
            <div className="h-4 bg-bg-surface rounded-sm w-3/4 mb-2" />
            <div className="h-3 bg-bg-surface rounded-sm w-1/2 mb-3" />
            <div className="h-3 bg-bg-surface rounded-sm w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (results.length === 0) return null;

  return (
    <div className="space-y-2">
      <p className="text-xs text-text-muted mb-3">
        {totalResults} result{totalResults !== 1 ? "s" : ""}
      </p>
      {results.map((paper) => (
        <div
          key={paper.id}
          className="bg-bg-surface border border-border rounded-sm p-4 hover:bg-bg-surface transition-colors cursor-pointer group relative overflow-hidden"
        >
          <DotPattern width={20} height={20} cx={1} cy={1} cr={0.8} className="fill-slate-500/10" />
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-text-primary group-hover:text-accent-warm transition-colors truncate">
                {paper.title}
              </h3>
              <p className="text-xs text-text-muted mt-1 truncate">
                {paper.authors.slice(0, 3).join(", ")}
                {paper.authors.length > 3 && ` et al.`}
              </p>
              <p className="text-xs text-text-muted mt-3 line-clamp-2">{paper.abstract}</p>
              <div className="flex items-center gap-4 mt-3">
                <span className="flex items-center gap-1 text-xs text-text-muted">
                  <Clock className="w-3 h-3" />
                  {paper.year}
                </span>
                <span className="flex items-center gap-1 text-xs text-text-muted">
                  <Quote className="w-3 h-3" />
                  {paper.citationCount} citations
                </span>
                <span className="text-xs text-accent-warm/70">{paper.field}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-xs font-mono text-accent-violet bg-accent-violet/10 px-1.5 py-0.5 rounded-sm">
                {Math.round(paper.relevanceScore * 100)}%
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
