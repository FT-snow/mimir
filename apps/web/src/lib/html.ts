export function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
}

/** Plain text and light markdown (headings, bold, bullets) to the HTML the notebook editor understands. */
export function textToHtml(text: string): string {
  const blocks = escapeHtml(text.trim()).split(/\n{2,}/)
  return blocks
    .map((block) => {
      const inline = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      const heading = block.match(/^#{1,4}\s+(.+?)(?:\n([\s\S]*))?$/)
      if (heading) return `<h3>${inline(heading[1])}</h3>${heading[2] ? textToHtmlLines(heading[2], inline) : ""}`
      return textToHtmlLines(block, inline)
    })
    .join("")
}

function textToHtmlLines(block: string, inline: (s: string) => string): string {
  const lines = block.split("\n")
  if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
    return `<ul>${lines.map((l) => `<li><p>${inline(l.replace(/^\s*[-*]\s+/, ""))}</p></li>`).join("")}</ul>`
  }
  return `<p>${lines.map(inline).join("<br>")}</p>`
}

export function htmlToText(html: string): string {
  const doc = new DOMParser().parseFromString(html.replace(/<\/(p|h\d|li)>|<br\s*\/?>/gi, "$& "), "text/html")
  return (doc.body.textContent ?? "").replace(/\s+/g, " ").trim()
}
