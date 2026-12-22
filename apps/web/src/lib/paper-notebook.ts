import { escapeHtml, textToHtml } from "@/lib/html"
import { byline, readNotes, type PaperSummary } from "@/lib/paper"

const SUMMARY_TIMEOUT_MS = 25000

async function fetchSummary(paper: PaperSummary): Promise<string | null> {
  if (!paper.abstract) return null
  try {
    const res = await fetch("/api/summary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: paper.title, abstract: paper.abstract, authors: paper.authors.join(", ") }),
      signal: AbortSignal.timeout(SUMMARY_TIMEOUT_MS),
    })
    if (!res.ok) return null
    return (await res.json()).summary ?? null
  } catch {
    return null
  }
}

/**
 * Builds the whole notebook before saving it once. Patching a summary in later would
 * overwrite whatever the reader had typed in the meantime.
 */
export async function createPaperNotebook<T>(
  paper: PaperSummary,
  create: (title: string, content: string) => Promise<T>
): Promise<T> {
  const summary = await fetchSummary(paper)
  const notes = readNotes(paper.id)
  const meta = byline(paper, Infinity)

  const content = [
    `<h1>${escapeHtml(paper.title)}</h1>`,
    meta && `<p>${escapeHtml(meta)}</p>`,
    paper.abstract && `<h2>Abstract</h2><p>${escapeHtml(paper.abstract)}</p>`,
    summary && `<h2>AI summary</h2>${textToHtml(summary)}`,
    `<h2>My notes</h2>${notes ? textToHtml(notes) : "<p></p>"}`,
  ]
    .filter(Boolean)
    .join("")

  return create(paper.title, content)
}
