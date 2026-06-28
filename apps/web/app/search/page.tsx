"use client";

import { useSearchStore } from "@/stores/search-store";
import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";

const NOTES_PREFIX = "mimir-paper-";

interface SearchResultPaper {
  id: string; title: string; authors: string[]; year: number; abstract: string;
  field: string; citationCount: number; doi?: string; relevanceScore?: number;
}

function PaperDetail({ paper, onClose }: { paper: SearchResultPaper; onClose: () => void }) {
  const [notes, setNotes] = useState("")
  const [saved, setSaved] = useState(false)
  const storageKey = `${NOTES_PREFIX}${paper.id}`

  useEffect(() => {
    const stored = localStorage.getItem(storageKey)
    if (stored) {
      setNotes(stored)
    } else {
      const meta = paper.authors?.length ? `Authors: ${paper.authors.join(", ")}` : ""
      const yr = paper.year ? ` (${paper.year})` : ""
      setNotes(paper.abstract
        ? `${paper.title}\n${meta}${yr}\n\n${paper.abstract}\n\n---\n`
        : `${paper.title}\n${meta}${yr}\n\n---\n`)
    }
  }, [paper.id])

  const handleSave = useCallback(() => {
    localStorage.setItem(storageKey, notes)
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }, [storageKey, notes])

  return (
    <div className="border border-border bg-card p-5 mt-3">
      <div className="flex items-start justify-between mb-4">
        <div className="min-w-0 flex-1 mr-4">
          <h2 className="font-serif text-lg text-text-primary mb-1">{paper.title}</h2>
          <p className="text-xs text-text-muted">
            {paper.authors?.join(", ")}{paper.year ? ` — ${paper.year}` : ""}
            {paper.citationCount > 0 ? ` · ${paper.citationCount.toLocaleString()} citations` : ""}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {!paper.id.startsWith("fb-") && (
            <>
              <a
                href={`https://arxiv.org/abs/${paper.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all"
              >
                arXiv
              </a>
              <a
                href={`https://arxiv.org/pdf/${paper.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all"
              >
                PDF
              </a>
            </>
          )}
          <button
            onClick={handleSave}
            className="text-xs uppercase tracking-widest px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all"
          >
            {saved ? "Saved!" : "Save Notes"}
          </button>
          <button onClick={onClose} className="p-1.5 text-text-muted hover:text-text-primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
      {paper.abstract && (
        <p className="text-sm text-text-secondary leading-relaxed mb-4">{paper.abstract}</p>
      )}
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full min-h-[200px] max-h-[500px] bg-bg-primary border border-border p-4 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-warm/50 resize-y overflow-y-auto"
        placeholder="Write your notes about this paper..."
      />
    </div>
  )
}

export default function SearchPage() {
  const { query, results, isSearching, totalResults, setQuery, searchPapers, loadMore } = useSearchStore();
  const [input, setInput] = useState(query);
  const router = useRouter();
  const [hasSearched, setHasSearched] = useState(false);
  const [addingToGraph, setAddingToGraph] = useState(false);
  const [addedToGraph, setAddedToGraph] = useState<string | null>(null);
  const [creatingNotebook, setCreatingNotebook] = useState<string | null>(null);
  const [addError, setAddError] = useState<string | null>(null);
  const [selectedPaper, setSelectedPaper] = useState<SearchResultPaper | null>(null);
  const getOrCreateWorkspace = useMutation(api.workspaces.getOrCreate);
  const createNotebook = useMutation(api.notebooks.create);
  const updateContent = useMutation(api.notebooks.updateContent);
  const [workspaceId, setWorkspaceId] = useState<Id<"workspaces"> | null>(null);

  useEffect(() => {
    getOrCreateWorkspace().then(setWorkspaceId).catch(() => {});
  }, [getOrCreateWorkspace]);

  const handleAddToGraph = async (paper: SearchResultPaper) => {
    setAddingToGraph(true);
    try {
      const res = await fetch("http://localhost:8000/api/seed/cognee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: paper.title,
          abstract: paper.abstract,
          authors: paper.authors,
          year: paper.year,
          citationCount: paper.citationCount,
        }),
      });
      if (res.ok) {
        setAddedToGraph(paper.id);
        setTimeout(() => setAddedToGraph(null), 2000);
      }
    } catch (err) {
      setAddError("Failed to add to graph");
      setTimeout(() => setAddError(null), 3000);
    } finally {
      setAddingToGraph(false);
    }
  };

  const handleOpenNotebook = async (paper: SearchResultPaper) => {
    if (!workspaceId || creatingNotebook) return;
    setCreatingNotebook(paper.id);
    try {
      const authors = paper.authors.join(", ");
      const abstract = paper.abstract || "";
      const year = paper.year || "";
      const citations = paper.citationCount || "";

      let baseContent = `<h1>${paper.title}</h1>
<p><strong>Authors:</strong> ${authors}</p>
<p><strong>Year:</strong> ${year} | <strong>Citations:</strong> ${citations}</p>
<hr/>
<p>${abstract}</p>`;

      const savedNotes = localStorage.getItem(`${NOTES_PREFIX}${paper.id}`);
      if (savedNotes) {
        baseContent += `\n<hr/>\n<h2>My Notes</h2>\n<p>${savedNotes.replace(/\n/g, "<br/>")}</p>`;
      }

      const id = await createNotebook({
        title: paper.title,
        content: baseContent,
        workspaceId,
      });

      fetch("http://localhost:8000/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: paper.title, abstract, authors }),
      })
        .then((r) => r.ok ? r.json() : null)
        .then((data) => {
          if (data?.summary) {
            const fullContent = `${baseContent}
<hr/>
<h2>AI Summary</h2>
<p>${data.summary.replace(/\n/g, "<br/>")}</p>`;
            updateContent({ id, content: fullContent });
          }
        })
        .catch(() => { console.warn("Failed to fetch summary data"); });

      router.push(`/notebooks/${id}`);
    } catch (err) {
      console.error("Failed to create notebook:", err);
      setCreatingNotebook(null);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    setSelectedPaper(null);
    searchPapers(input, 0);
  };

  const handlePaperClick = (paper: SearchResultPaper) => {
    if (selectedPaper?.id === paper.id) {
      setSelectedPaper(null)
    } else {
      setSelectedPaper(paper)
    }
  }

  return (
    <div className="bg-bg-primary min-h-full">
      <div className="max-w-5xl mx-auto px-8 pt-8 pb-24">
          <form onSubmit={handleSearch} className="mb-8">
            <input
              type="text"
              value={input}
              onChange={(e) => { setInput(e.target.value); setQuery(e.target.value); }}
              placeholder="Search papers, concepts, methods..."
              className="w-full h-12 px-4 bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-warm/50"
              autoFocus
            />
          </form>

          {hasSearched && (
            <div className="mb-6 text-xs text-text-muted uppercase tracking-widest">
              {isSearching ? "Searching..." : `${totalResults} results for "${query}"`}
            </div>
          )}

          {isSearching && (
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border border-border bg-card p-5 animate-pulse">
                  <div className="h-4 bg-surface rounded w-3/4 mb-3" />
                  <div className="h-3 bg-surface rounded w-1/2 mb-2" />
                  <div className="h-3 bg-surface rounded w-full mb-1" />
                  <div className="h-3 bg-surface rounded w-2/3" />
                </div>
              ))}
            </div>
          )}

          {!isSearching && hasSearched && results.length === 0 && (
            <div className="text-center py-16 text-text-muted">
              <p className="text-sm">No results found. Try different keywords.</p>
            </div>
          )}

          {addError && (
            <p className="text-[10px] text-accent-warm mt-1 mb-3">{addError}</p>
          )}
          {!isSearching && results.length > 0 && (
            <div className="space-y-3">
              {results.map((paper) => (
                <div key={paper.id}>
                  <div
                    className={`border border-border bg-card p-5 cursor-pointer hover:border-text-muted/30 transition-all duration-300 ${
                      selectedPaper?.id === paper.id ? "border-accent-warm/40" : ""
                    }`}
                    onClick={() => handlePaperClick(paper)}
                  >
                    <h3 className="font-serif text-base text-text-primary mb-2">{paper.title}</h3>
                    <p className="text-xs text-text-muted mb-2">
                      {paper.authors.join(", ")} — {paper.year}
                    </p>
                    <p className="text-sm text-text-secondary line-clamp-2 mb-4 leading-relaxed">
                      {paper.abstract}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-text-muted">
                      <span className="text-accent-sage">{paper.citationCount.toLocaleString()} citations</span>
                      <span>{paper.field}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleAddToGraph(paper); }}
                        disabled={addingToGraph}
                        className="text-xs uppercase tracking-widest px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all disabled:opacity-40"
                      >
                        {addedToGraph === paper.id ? "Added" : addingToGraph ? "Adding..." : "Add to Graph"}
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleOpenNotebook(paper); }}
                        disabled={creatingNotebook === paper.id}
                        className="text-xs uppercase tracking-widest px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all disabled:opacity-40"
                      >
                        {creatingNotebook === paper.id ? "Creating..." : "Notebook"}
                      </button>
                    </div>
                  </div>
                  {selectedPaper?.id === paper.id && (
                    <PaperDetail paper={paper} onClose={() => setSelectedPaper(null)} />
                  )}
                </div>
              ))}
            </div>
          )}

          {!isSearching && results.length > 0 && results.length < totalResults && (
            <div className="text-center mt-6">
              <button
                onClick={loadMore}
                className="text-xs uppercase tracking-widest px-6 py-3 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all"
              >
                Load More ({totalResults - results.length} remaining)
              </button>
            </div>
          )}

          {!hasSearched && (
            <div className="text-center py-24 text-text-muted">
              <p className="text-sm">Search across millions of research papers</p>
            </div>
          )}
      </div>
    </div>
  );
}
