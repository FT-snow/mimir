"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { useSearchStore } from "@/stores/search-store";

export function SearchBar() {
  const { query, setQuery } = useSearchStore();
  const { searchPapers } = useSearchStore();
  const [localQuery, setLocalQuery] = useState(query);

  const handleSearch = (q: string) => {
    setQuery(q);
    if (!q.trim()) return;
    searchPapers(q, 0);
  };

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
      <input
        type="text"
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch(localQuery);
        }}
        placeholder="Search papers, concepts, methods..."
        className="w-full h-10 pl-10 pr-8 bg-bg-surface border border-border rounded-sm text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-warm/30 focus:border-accent-warm transition-all"
      />
      {localQuery && (
        <button
          onClick={() => {
            setLocalQuery("");
            setQuery("");
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
