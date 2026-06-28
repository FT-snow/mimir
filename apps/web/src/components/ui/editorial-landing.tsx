"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { GLSLHills } from "@/components/ui/glsl-hills";

const navCards = [
  {
    title: "Dashboard",
    desc: "Import papers, track stats, navigate your research ecosystem.",
    path: "/dashboard",
    colSpan: "col-span-1",
    rowSpan: "row-span-1",
  },
  {
    title: "Graph",
    desc: "3D knowledge network — explore connections between concepts.",
    path: "/graph",
    colSpan: "col-span-1",
    rowSpan: "row-span-2",
  },
  {
    title: "Search",
    desc: "Discover papers across Semantic Scholar and beyond.",
    path: "/search",
    colSpan: "col-span-1",
    rowSpan: "row-span-1",
  },
  {
    title: "Notebooks",
    desc: "AI-powered research notebooks with live analysis.",
    path: "/notebooks",
    colSpan: "col-span-1",
    rowSpan: "row-span-1",
  },
  {
    title: "AI Chat",
    desc: "Ask questions grounded in papers from your graph.",
    path: "/ai",
    colSpan: "col-span-1",
    rowSpan: "row-span-1",
  },
];

export function EditorialLanding() {
  const router = useRouter();
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    tl.fromTo(
      headlineRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.8 }
    )
    .fromTo(
      subtitleRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6 },
      "-=0.4"
    )
    .fromTo(
      gridRef.current ? Array.from(gridRef.current.children) : [],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
      "-=0.3"
    )
    .fromTo(
      footerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.4 },
      "-=0.2"
    );
  }, []);

  return (
    <div className="relative flex h-full w-full flex-col items-center overflow-hidden bg-bg-primary">
      <div className="absolute inset-0 z-0">
        <GLSLHills />
      </div>
      <div className="relative z-10 flex-1 overflow-y-auto w-full">
        <div className="max-w-5xl mx-auto px-8 pt-28 pb-16">
          <div className="mb-16">
            <h1
              ref={headlineRef}
              className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.08] tracking-tight text-text-primary"
            >
              Research Mesh
              <br />
              <span className="text-text-muted">Engine</span>
            </h1>
            <p
              ref={subtitleRef}
              className="mt-6 max-w-xl text-base text-text-secondary leading-relaxed"
            >
              An AI-powered research operating system. Import papers, explore a living
              knowledge graph, and interact with your research through intelligent notebooks.
            </p>
          </div>

          <div
            ref={gridRef}
            className="grid grid-cols-2 md:grid-cols-3 gap-3"
          >
            {navCards.map((card) => (
              <motion.button
                key={card.title}
                onClick={() => router.push(card.path)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`${card.colSpan} ${card.rowSpan} group text-left bg-card/80 backdrop-blur-sm border border-border/60 hover:border-text-muted/30 transition-colors duration-300 p-5`}
              >
                <div className="flex flex-col h-full">
                  <h3 className="font-serif text-lg text-text-primary group-hover:text-accent-warm transition-colors duration-300">
                    {card.title}
                  </h3>
                  <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>

          <footer ref={footerRef} className="mt-16 pt-6 border-t border-border/60">
            <p className="text-xs text-text-muted">
              &copy; 2026 Research Mesh Engine
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
