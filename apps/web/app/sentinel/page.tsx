"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const slides = [
  {
    title: "SENTINEL",
    subtitle: "Agentic AI with Verifiable Memory",
    tag: "Built for SBI GFF 2026 Agentic AI Challenge",
    body: 'The agent decides. Sentinel <span class="text-accent-warm">proves</span> it.',
    visual: "hero",
  },
  {
    title: "India Already Solved Identity",
    subtitle: "The Problem Is No Longer KYC",
    tag: "",
    body: "India already operates one of the world's most successful digital identity infrastructures. CKYCR allows customers to complete KYC once and reuse it across regulated institutions.",
    items: [
      "Identity verification",
      "Compliance onboarding",
      "KYC duplication",
      "Customer friction",
    ],
    callout: "Identity is solved. Accountability is not.",
    visual: "ckyc",
  },
  {
    title: "The Accountability Gap",
    subtitle: "What Happens When AI Makes Decisions?",
    tag: "",
    body: "As banks adopt Agentic AI, autonomous agents make decisions: opening accounts, recommending loans, suggesting investments, triggering alerts, reaching out to customers. Months later a regulator asks: Why?",
    callout: "Today's banking stack records actions. It does not record accountable reasoning.",
    visual: "gap",
  },
  {
    title: "Why This Matters Now",
    subtitle: "Agentic AI Is Ready. Governance Isn't.",
    tag: "",
    body: "Modern AI agents can understand context, analyze behavior, execute workflows, personalize, and interact with APIs. The challenge isn't intelligence — it's trust.",
    items: [
      "Capability ✓",
      "Automation ✓",
      "Accountability ✗",
    ],
    callout: "Without verifiable decision trails, adoption remains limited.",
    visual: "trust",
  },
  {
    title: "Introducing SENTINEL",
    subtitle: "The Missing Infrastructure Layer",
    tag: "",
    body: "Sentinel is a middleware accountability layer between AI agents and core banking systems. Before any action executes, the agent must formally declare:",
    items: [
      "What it wants to do",
      "Why it wants to do it",
      "Which data informed the decision",
      "Whether customer consent exists",
    ],
    callout: "The agent decides. Sentinel proves it.",
    visual: "architecture",
  },
  {
    title: "Three Design Principles",
    subtitle: "",
    tag: "",
    body: "",
    items: [
      "Policy Before Execution — Guardrails stop invalid actions before they occur",
      "No PII On-Chain — Only hashes and metadata. Customer data never enters the ledger.",
      "Built On Existing Infrastructure — Complements CKYCR and SBI systems.",
    ],
    callout: "No replacement required.",
    visual: "principles",
  },
  {
    title: "How Sentinel Works",
    subtitle: "Decision Verification Lifecycle",
    tag: "",
    body: "Every autonomous action follows the same workflow.",
    items: [
      "1. Agent drafts intent",
      "2. Policy engine validates",
      "3. Consent is verified",
      "4. Decision proof written to ledger",
      "5. Action executes",
    ],
    callout: "No action executes without policy approval.",
    visual: "lifecycle",
  },
  {
    title: "The Intent Record",
    subtitle: "The Foundation of Accountability",
    tag: "",
    body: "Every decision generates a structured intent record capturing:",
    items: [
      "Decision Context — What action was proposed?",
      "Data Context — What information informed the decision?",
      "Policy Context — What rules were checked?",
      "Consent Context — Was valid consent available?",
      "Model Context — Which model version produced the result?",
    ],
    callout: "Think of it as a flight recorder for AI decisions.",
    visual: "record",
  },
  {
    title: "The Replay Engine",
    subtitle: "The Hero Feature",
    tag: "",
    body: "Traditional systems create logs. Sentinel creates <span class=\"text-accent-sage\">replayable decisions</span>.",
    items: [
      "Original inputs",
      "Reasoning trace",
      "Policy version",
      "Consent state",
      "Model version",
      "Final outcome",
    ],
    callout: "It turns a static log into an answerable question.",
    visual: "replay",
  },
  {
    title: "Real-World Use Cases",
    subtitle: "Where Replay Delivers Value",
    tag: "",
    body: "",
    items: [
      "Customer Disputes — Replay shows trigger, consent, recommendation path",
      "Regulatory Audits — RBI requests explanation. Replay reconstructs the decision",
      "Internal Debugging — Investigate bias or drift. Replay reveals patterns",
    ],
    callout: "Every action becomes verifiable years later.",
    visual: "usecases",
  },
  {
    title: "Why a Ledger?",
    subtitle: "Database vs Ledger",
    tag: "",
    body: "A bank-owned database cannot independently prove records were never modified. A permissioned ledger provides:",
    items: [
      "Tamper Evidence — Retroactive changes become detectable",
      "Independence — Records exist outside a single authority",
      "Auditability — Evidence remains verifiable years later",
    ],
    callout: 'A database says "Trust us." A ledger says "Verify it."',
    visual: "ledger",
  },
  {
    title: "Mapping to SBI's Three Pillars",
    subtitle: "One Accountability Layer. Three Pillars.",
    tag: "",
    body: "",
    items: [
      "Customer Acquisition — Conversational onboarding, eligibility, account opening",
      "Digital Adoption — Investment nudges, payment recommendations, discovery",
      "Digital Engagement — Life-event outreach, financial wellness, behavior",
    ],
    callout: "Every AI action becomes accountable.",
    visual: "pillars",
  },
  {
    title: "System Architecture",
    subtitle: "Sentinel Architecture",
    tag: "",
    body: "Tech Stack: Hyperledger Fabric · LLM Agents · REST/gRPC · CKYCR · SBI APIs",
    items: [
      "Channel Layer — YONO · WhatsApp · Branch",
      "Agentic AI Layer — Acquisition · Adoption · Engagement",
      "Orchestrator",
      "Sentinel Trust Layer — Policy Engine · Decision Ledger · Replay Engine",
      "Core Banking — Payments · CRM · Risk · Accounts",
    ],
    callout: "One accountability layer for every SBI agent.",
    visual: "stack",
  },
  {
    title: "Impact for SBI",
    subtitle: "Trustworthy Agentic Banking",
    tag: "",
    body: "",
    items: [
      "Trust At Scale — Every decision becomes provable",
      "Faster Resolution — Disputes resolved in minutes",
      "Regulatory Confidence — Evidence-based compliance",
      "Reusable Infrastructure — One layer for every future agent",
    ],
    callout: "Trustworthy Agentic Banking.",
    visual: "impact",
  },
  {
    title: "Hackathon Build Scope",
    subtitle: "What We Will Build",
    tag: "",
    body: "",
    items: [
      "Core: Policy Engine · Intent Record · Ledger Writer · Replay Engine",
      "Demo: Acquisition Agent · Adoption Agent · Engagement Agent",
    ],
    callout: "One build powers all three SBI pillars.",
    visual: "scope",
  },
  {
    title: "SENTINEL",
    subtitle: "",
    tag: "",
    body: 'Agentic AI will transform banking. The institutions that succeed will not be the ones with the smartest agents. They will be the ones that can <span class="text-accent-sage">prove</span> those agents acted correctly.',
    callout: "Sentinel makes that possible.",
    visual: "closing",
  },
];

export default function SentinelPresentation() {
  const [idx, setIdx] = useState(0);
  const slide = slides[idx];
  const last = slides.length - 1;
  const cover = idx === 0 || idx === last;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector("[role=dialog]")) return;
      if (e.key === "ArrowRight") setIdx((i) => Math.min(last, i + 1));
      if (e.key === "ArrowLeft") setIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [last]);

  return (
    <div className="flex flex-1 flex-col">
      <section
        aria-roledescription="slide"
        aria-label={`Slide ${idx + 1} of ${slides.length}`}
        aria-live="polite"
        className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-5 py-12 md:px-8"
      >
        {cover ? (
          <>
            <h1 className="font-serif text-5xl leading-none md:text-7xl">{slide.title}</h1>
            {slide.subtitle && <p className="mt-5 font-serif text-xl text-accent-warm md:text-2xl">{slide.subtitle}</p>}
            <p
              className="mt-8 max-w-3xl font-serif text-2xl leading-snug md:text-3xl"
              dangerouslySetInnerHTML={{ __html: slide.body }}
            />
            {(slide.callout || slide.tag) && <p className="mt-8 text-base text-text-secondary">{slide.callout || slide.tag}</p>}
          </>
        ) : (
          <>
            <h1 className="font-serif text-3xl leading-tight md:text-5xl">{slide.title}</h1>
            {slide.subtitle && <p className="mt-3 text-lg text-accent-warm">{slide.subtitle}</p>}
            {slide.body && (
              <p
                className="mt-6 max-w-[65ch] text-base leading-relaxed text-text-secondary md:text-lg"
                dangerouslySetInnerHTML={{ __html: slide.body }}
              />
            )}
            {slide.items && (
              <ul className="mt-6 max-w-[65ch] list-disc space-y-2.5 pl-5 text-base leading-relaxed marker:text-accent-warm">
                {slide.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {slide.callout && <p className="mt-8 rounded-md bg-card px-5 py-4 font-serif text-lg">{slide.callout}</p>}
          </>
        )}
      </section>

      <div className="sticky bottom-(--tabs) border-t border-border bg-bg-primary">
        <div className="mx-auto flex max-w-4xl items-center gap-4 px-5 py-2 md:px-8">
          <Button variant="outline" size="icon" className="size-11" aria-label="Previous slide" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>
            <ChevronLeft strokeWidth={1.5} />
          </Button>
          <div className="hidden flex-1 md:flex">
            {slides.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`Slide ${i + 1}: ${s.title}`}
                aria-current={i === idx ? "true" : undefined}
                className="group flex h-11 flex-1 items-center px-0.5"
              >
                <span className={cn("h-1 w-full transition-colors", i === idx ? "bg-accent-warm" : "bg-control group-hover:bg-text-muted")} />
              </button>
            ))}
          </div>
          <span className="flex-1 text-center text-sm tabular-nums text-text-secondary md:flex-none">{idx + 1} of {slides.length}</span>
          <Button variant="outline" size="icon" className="size-11" aria-label="Next slide" disabled={idx === last} onClick={() => setIdx(idx + 1)}>
            <ChevronRight strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </div>
  );
}
