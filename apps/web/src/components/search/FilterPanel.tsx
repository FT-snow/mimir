"use client";

import { useSearchStore } from "@/stores/search-store";
import { SlidersHorizontal, X } from "lucide-react";
import { DotPattern } from "@/components/ui/dot-pattern";

export function FilterPanel() {
  const { filters, setFilters, resetFilters } = useSearchStore();

  const hasActiveFilters =
    filters.minCitations > 0 ||
    filters.field.length > 0 ||
    filters.method.length > 0;

  return (
    <div className="bg-bg-surface border border-border rounded-sm p-3 relative overflow-hidden">
      <DotPattern width={20} height={20} cx={1} cy={1} cr={0.8} className="fill-slate-500/10" />
      <div className="relative z-10">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-text-muted" />
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Filters
          </span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="text-xs text-accent-warm hover:text-accent-warm/80 transition-colors flex items-center gap-1"
          >
            <X className="w-3 h-3" /> Clear
          </button>
        )}
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-text-muted mb-1 block">Min Citations</label>
          <input
            type="number"
            value={filters.minCitations}
            onChange={(e) => setFilters({ minCitations: parseInt(e.target.value) || 0 })}
            placeholder="0"
            className="w-full h-8 px-2 bg-bg-surface border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent-warm/30"
          />
        </div>

        <div>
          <label className="text-xs text-text-muted mb-1 block">Year Range</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={filters.yearRange[0]}
              onChange={(e) =>
                setFilters({ yearRange: [parseInt(e.target.value) || 1900, filters.yearRange[1]] })
              }
              className="w-full h-8 px-2 bg-bg-surface border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent-warm/30"
            />
            <span className="text-text-muted text-xs">—</span>
            <input
              type="number"
              value={filters.yearRange[1]}
              onChange={(e) =>
                setFilters({ yearRange: [filters.yearRange[0], parseInt(e.target.value) || 2026] })
              }
              className="w-full h-8 px-2 bg-bg-surface border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent-warm/30"
            />
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
