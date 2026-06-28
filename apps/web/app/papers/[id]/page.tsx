"use client"

import { useState, useEffect, useCallback } from "react"
import { useParams, useRouter } from "next/navigation"
import { apiClient } from "@/lib/api"

const STORAGE_PREFIX = "mimir-paper-"

interface PaperSection {
  heading: string
  body: string
}

interface PaperCitation {
  text: string
}

interface PaperContent {
  id: string
  title: string
  authors: string[]
  year: number
  abstract: string
  field: string
  citationCount: number
  doi?: string
  sections: PaperSection[]
  citations: PaperCitation[]
  contentSource: string
  arxivUrl?: string
  pdfUrl?: string
}

export default function PaperDetailPage() {
  const params = useParams() as { id: string }
  const router = useRouter()
  const paperId = params.id

  const [paper, setPaper] = useState<PaperContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState<string>("Abstract")
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set())
  const [citPopup, setCitPopup] = useState<{ text: string; x: number; y: number } | null>(null)
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  // Load paper
  useEffect(() => {
    let cancelled = false

    // Check sessionStorage first (instant load from search click)
    const cached = sessionStorage.getItem(`paper-data-${paperId}`)
    if (cached) {
      try {
        const data = JSON.parse(cached)
        if (!cancelled) {
          setPaper(data)
          setLoading(false)
          // Still fetch in background for updates
        }
      } catch {}
    }

    // Also check localStorage for notes
    const savedNotes = localStorage.getItem(`${STORAGE_PREFIX}${paperId}`)

    // Fetch from API
    apiClient.get(`/api/papers/${paperId}`)
      .then((data: any) => {
        if (!cancelled) {
          setPaper(data)
          setLoading(false)
          // Cache in localStorage (metadata only)
          localStorage.setItem(`${STORAGE_PREFIX}${paperId}`, JSON.stringify(data))
          // Expand first section by default
          if (data.sections?.length > 0) {
            setExpandedSections(new Set([data.sections[0].heading]))
          }
        }
      })
      .catch((err: any) => {
        if (!cancelled) {
          setError("Failed to load paper. Please try again.")
          setLoading(false)
        }
      })

    return () => { cancelled = true }
  }, [paperId])

  const handleSave = useCallback(async () => {
    if (!paper) return
    setSaving(true)
    try {
      localStorage.setItem(`${STORAGE_PREFIX}${paperId}`, JSON.stringify(paper))
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } finally {
      setSaving(false)
    }
  }, [paper, paperId])

  const toggleSection = (heading: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev)
      if (next.has(heading)) next.delete(heading)
      else next.add(heading)
      return next
    })
  }

  const scrollToSection = (heading: string) => {
    setActiveSection(heading)
    const el = document.getElementById(`section-${heading.replace(/\s+/g, "-")}`)
    el?.scrollIntoView({ behavior: "smooth" })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="flex items-center gap-3">
          <span className="w-5 h-5 border border-accent-warm border-t-transparent animate-spin" />
          <span className="text-sm text-text-muted">Loading paper...</span>
        </div>
      </div>
    )
  }

  if (error || !paper) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="font-serif text-xl text-text-primary mb-2">Paper not found</h1>
          <p className="text-sm text-text-muted mb-6">{error || "This paper could not be loaded."}</p>
          <button onClick={() => router.push("/search")} className="text-xs uppercase tracking-widest px-4 py-2 border border-border text-text-muted hover:text-text-primary transition-all">
            Back to Search
          </button>
        </div>
      </div>
    )
  }

  const sections = paper.sections || []
  const sectionHeadings = sections.map(s => s.heading).filter(Boolean)

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Top navigation bar */}
      <div className="sticky top-0 z-40 bg-bg-primary/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-12 flex items-center justify-between">
          <button onClick={() => router.back()} className="text-xs uppercase tracking-widest text-text-muted hover:text-text-primary transition-colors">
            &larr; Back
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className="text-xs uppercase tracking-wider px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all disabled:opacity-40"
            >
              {saving ? "Saving..." : saved ? "Saved!" : "Save"}
            </button>
            <button
              onClick={() => router.push(`/notebooks/new?title=${encodeURIComponent(paper.title)}&abstract=${encodeURIComponent(paper.abstract)}`)}
              className="text-xs uppercase tracking-wider px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all"
            >
              + Notebook
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 flex gap-8">
        {/* Sidebar — Table of Contents */}
        {sectionHeadings.length > 0 && (
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-20 space-y-1">
              <h3 className="text-[10px] uppercase tracking-widest text-text-muted mb-3">Contents</h3>
              {sectionHeadings.map((h) => (
                <button
                  key={h}
                  onClick={() => scrollToSection(h)}
                  className={`block w-full text-left text-xs py-1.5 px-2 border-l-2 transition-all ${
                    activeSection === h
                      ? "border-accent-warm text-text-primary bg-accent-warm/5"
                      : "border-transparent text-text-muted hover:text-text-primary hover:border-text-muted/30"
                  }`}
                >
                  {h}
                </button>
              ))}
              {paper.citations?.length > 0 && (
                <button
                  onClick={() => scrollToSection("References")}
                  className={`block w-full text-left text-xs py-1.5 px-2 border-l-2 transition-all ${
                    activeSection === "References"
                      ? "border-accent-warm text-text-primary bg-accent-warm/5"
                      : "border-transparent text-text-muted hover:text-text-primary hover:border-text-muted/30"
                  }`}
                >
                  References ({paper.citations.length})
                </button>
              )}
            </div>
          </aside>
        )}

        {/* Main content */}
        <main className="flex-1 min-w-0">
          {/* Paper header */}
          <header className="mb-8 pb-8 border-b border-border">
            <div className="flex items-center gap-2 text-[10px] text-text-muted uppercase tracking-widest mb-3">
              <span className="text-accent-warm">{paper.field}</span>
              <span>·</span>
              <span>{paper.year}</span>
              <span>·</span>
              <span>{paper.citationCount.toLocaleString()} citations</span>
              {paper.contentSource === "full" && (
                <>
                  <span>·</span>
                  <span className="text-accent-sage">Full text available</span>
                </>
              )}
            </div>
            <h1 className="font-serif text-2xl text-text-primary leading-snug mb-3">{paper.title}</h1>
            <p className="text-sm text-text-muted mb-4">{paper.authors.join(", ")}</p>
            <div className="flex items-center gap-3">
              {paper.arxivUrl && (
                <a href={paper.arxivUrl} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-wider px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all">
                  View on arXiv
                </a>
              )}
              {paper.pdfUrl && (
                <a href={paper.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-wider px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all">
                  Open PDF
                </a>
              )}
              {paper.doi && (
                <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-wider px-3 py-1.5 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all">
                  DOI
                </a>
              )}
            </div>
          </header>

          {/* Paper sections */}
          {sections.map((section) => (
            <section
              key={section.heading}
              id={`section-${section.heading.replace(/\s+/g, "-")}`}
              className="mb-6 border border-border bg-bg-surface overflow-hidden"
            >
              <button
                onClick={() => toggleSection(section.heading)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-accent-warm/[0.02] transition-colors text-left"
              >
                <h2 className="font-serif text-sm text-text-primary">{section.heading || "Section"}</h2>
                <svg
                  width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                  className={`text-text-muted transition-transform ${expandedSections.has(section.heading) ? "rotate-180" : ""}`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {expandedSections.has(section.heading) && (
                <div className="px-4 pb-4">
                  <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">{section.body}</p>
                </div>
              )}
            </section>
          ))}

          {/* Citations section */}
          {paper.citations?.length > 0 && (
            <section id="section-References" className="mb-6 border border-border bg-bg-surface overflow-hidden">
              <button
                onClick={() => toggleSection("References")}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-accent-warm/[0.02] transition-colors text-left"
              >
                <h2 className="font-serif text-sm text-text-primary">References ({paper.citations.length})</h2>
                <svg
                  width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                  className={`text-text-muted transition-transform ${expandedSections.has("References") ? "rotate-180" : ""}`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {expandedSections.has("References") && (
                <div className="px-4 pb-4 space-y-2">
                  {paper.citations.map((cit, i) => (
                    <div key={i} className="text-xs text-text-muted leading-relaxed border-l-2 border-border pl-3 py-1">
                      <span className="text-[10px] text-text-muted/50 mr-2">[{i + 1}]</span>
                      {cit.text}
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* No sections fallback */}
          {sections.length === 0 && paper.abstract && (
            <div className="border border-border bg-bg-surface p-4">
              <h2 className="font-serif text-sm text-text-primary mb-2">Abstract</h2>
              <p className="text-sm text-text-secondary leading-relaxed">{paper.abstract}</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
