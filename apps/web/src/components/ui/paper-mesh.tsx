"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { MESH_HEIGHT, MESH_WIDTH, type MeshPaper } from "@/lib/mesh-layout";
import { cn } from "@/lib/utils";

const REACH = 40;

/** The paper library as a flat map. Point at or tap a paper to see what it links to, then walk from there. */
export function PaperMesh({ papers, edges, start }: { papers: MeshPaper[]; edges: [number, number][]; start: number }) {
  const [active, setActive] = useState(start);
  const paper = papers[active];
  const near = useMemo(() => new Set(paper.links), [paper]);

  const pick = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * MESH_WIDTH;
    const y = ((e.clientY - box.top) / box.height) * MESH_HEIGHT;
    let best = -1;
    let bestDistance = REACH;
    papers.forEach((p, i) => {
      const d = Math.hypot(p.x - x, p.y - y) - p.r;
      if (d < bestDistance) {
        best = i;
        bestDistance = d;
      }
    });
    if (best >= 0) setActive(best);
  };

  return (
    <figure className="min-w-0">
      <svg
        viewBox={`0 0 ${MESH_WIDTH} ${MESH_HEIGHT}`}
        role="img"
        aria-label={`Map of ${papers.length} papers and the links between them`}
        className="block w-full cursor-crosshair"
        onPointerMove={(e) => e.pointerType === "mouse" && pick(e)}
        onPointerDown={pick}
      >
        <g stroke="#6B6156" strokeWidth="1.2">
          {edges.map(([a, b], i) => (
            <line key={i} x1={papers[a].x} y1={papers[a].y} x2={papers[b].x} y2={papers[b].y} />
          ))}
        </g>
        <g fill="#8F8475">
          {papers.map((p) => (
            <circle key={p.id} cx={p.x} cy={p.y} r={p.r} />
          ))}
        </g>
        <g pointerEvents="none">
          {paper.links.map((i) => (
            <line key={i} x1={paper.x} y1={paper.y} x2={papers[i].x} y2={papers[i].y} stroke="#D4A574" strokeWidth="2" />
          ))}
          {[...near].map((i) => (
            <circle key={i} cx={papers[i].x} cy={papers[i].y} r={papers[i].r + 1} fill="#D4A574" />
          ))}
          <circle cx={paper.x} cy={paper.y} r={paper.r + 5} fill="#EDE8DF" />
        </g>
      </svg>

      <figcaption className="mt-5 grid gap-x-8 gap-y-3 md:h-32 md:grid-cols-2">
        <div>
          <Link href={`/papers/${paper.id}`} className="group block">
            <span className="line-clamp-2 font-medium leading-snug group-hover:text-accent-warm">{paper.title}</span>
            <span className="mt-1 block text-sm text-text-muted">{paper.byline}</span>
            <span className="mt-2 inline-flex items-center gap-1.5 text-sm text-accent-warm">
              Read this paper <ArrowRight className="size-3.5" aria-hidden />
            </span>
          </Link>
        </div>
        <div className="hidden md:block">
          <p className="text-sm text-text-muted">
            {paper.links.length === 0 ? "No links to other papers here" : `Linked to ${paper.links.length} ${paper.links.length === 1 ? "paper" : "papers"}`}
          </p>
          <ul className="mt-1">
            {paper.links.slice(0, 3).map((i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn("block w-full truncate py-1 text-left text-sm text-text-secondary transition-colors hover:text-text-primary")}
                >
                  {papers[i].title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </figcaption>
    </figure>
  );
}
