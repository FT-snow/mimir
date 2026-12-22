export type PaperSummary = {
  id: string
  title: string
  authors: string[]
  year?: number
  abstract: string
  field?: string
  citationCount?: number
  doi?: string | null
}

const ARXIV_ID = /^\d{4}\.\d{4,5}(v\d+)?$/
const NOTES_PREFIX = "mimir-paper-"
const CACHE_PREFIX = "paper-data-"

/** Pulls an arXiv ID out of an ID, a DOI such as 10.48550/arXiv.1706.03762, or an arxiv.org link. */
export function parseArxivId(input: string): string | null {
  const match = input.trim().match(/(?:^|arxiv[.:/]|\/abs\/|\/pdf\/)(\d{4}\.\d{4,5}(?:v\d+)?)(?:\.pdf)?$/i)
  return match ? match[1] : null
}

export function isReadableId(id: string): boolean {
  return id.startsWith("fb-") || ARXIV_ID.test(id)
}

/** The ID the paper page can open, or null when the paper only exists on another site. */
export function readableId(paper: PaperSummary): string | null {
  if (isReadableId(paper.id)) return paper.id
  return paper.doi ? parseArxivId(paper.doi) : null
}

export function externalLinks(paper: PaperSummary): { label: string; href: string }[] {
  const links: { label: string; href: string }[] = []
  const arxivId = ARXIV_ID.test(paper.id) ? paper.id : paper.doi ? parseArxivId(paper.doi) : null
  if (arxivId) {
    links.push({ label: "arXiv", href: `https://arxiv.org/abs/${arxivId}` })
    links.push({ label: "PDF", href: `https://arxiv.org/pdf/${arxivId}` })
  }
  if (/^[0-9a-f]{40}$/.test(paper.id)) {
    links.push({ label: "Semantic Scholar", href: `https://www.semanticscholar.org/paper/${paper.id}` })
  }
  if (paper.doi) links.push({ label: "DOI", href: `https://doi.org/${paper.doi}` })
  return links
}

export function byline(paper: Pick<PaperSummary, "authors" | "year" | "citationCount">, maxAuthors = 4): string {
  const authors = paper.authors ?? []
  const names = authors.slice(0, maxAuthors).join(", ") + (authors.length > maxAuthors ? " and others" : "")
  return [
    names,
    paper.year ? String(paper.year) : "",
    paper.citationCount ? `${paper.citationCount.toLocaleString("en")} citations` : "",
  ]
    .filter(Boolean)
    .join(" · ")
}

/** Hands search metadata to the paper page so it can render before its own request finishes. */
export function cachePaper(paper: PaperSummary) {
  try {
    sessionStorage.setItem(CACHE_PREFIX + (readableId(paper) ?? paper.id), JSON.stringify(paper))
  } catch {}
}

export function readCachedPaper(id: string): PaperSummary | null {
  try {
    const raw = sessionStorage.getItem(CACHE_PREFIX + id)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function readNotes(id: string): string {
  try {
    const raw = localStorage.getItem(NOTES_PREFIX + id) ?? ""
    // Older versions saved the whole paper as JSON under the notes key.
    return /^\{"(paperId|id)":/.test(raw) ? "" : raw
  } catch {
    return ""
  }
}

export function writeNotes(id: string, notes: string): boolean {
  try {
    if (notes.trim()) localStorage.setItem(NOTES_PREFIX + id, notes)
    else localStorage.removeItem(NOTES_PREFIX + id)
    return true
  } catch {
    return false
  }
}

export function countNotes(): number {
  try {
    return Object.keys(localStorage).filter((k) => k.startsWith(NOTES_PREFIX) && readNotes(k.slice(NOTES_PREFIX.length))).length
  } catch {
    return 0
  }
}
