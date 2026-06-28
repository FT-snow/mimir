"use client";

import { useState } from "react";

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

  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary overflow-hidden">
      <div className="fixed inset-0 z-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(196,149,106,0.3)_0%,_transparent_70%)]" />
      </div>

      <div className="fixed top-4 left-4 z-20 flex items-center gap-2">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent-warm">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        <span className="font-serif text-sm tracking-wider text-text-muted">SENTINEL</span>
      </div>

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
        <button
          onClick={() => setIdx(Math.max(0, idx - 1))}
          disabled={idx === 0}
          className="p-2 border border-border text-text-muted hover:text-text-primary disabled:opacity-30 transition-all"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <span className="font-mono text-xs text-text-muted tabular-nums">
          {String(idx + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
        <button
          onClick={() => setIdx(Math.min(slides.length - 1, idx + 1))}
          disabled={idx === slides.length - 1}
          className="p-2 border border-border text-text-muted hover:text-text-primary disabled:opacity-30 transition-all"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>

      <div className="fixed bottom-4 right-4 z-20">
        <div className="flex gap-1">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-2 transition-all ${
                i === idx ? "w-6 bg-accent-warm" : "w-2 bg-surface hover:bg-text-muted"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
        <div className="max-w-4xl w-full">
          {idx === 0 ? (
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 border border-accent-warm/20 bg-card mb-8">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent-warm">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h1 className="font-serif text-5xl lg:text-7xl tracking-wider mb-4 text-text-primary">
                {slide.title}
              </h1>
              <p className="font-serif text-xl lg:text-2xl text-accent-warm mb-3">
                {slide.subtitle}
              </p>
              <p className="font-serif text-sm text-text-muted mb-8">{slide.tag}</p>
              <p
                className="font-serif text-2xl lg:text-3xl"
                dangerouslySetInnerHTML={{ __html: slide.body }}
              />
            </div>
          ) : idx === slides.length - 1 ? (
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 border border-accent-sage/20 bg-card mb-8">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent-sage">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h1 className="font-serif text-5xl lg:text-7xl tracking-wider mb-8 text-text-primary">
                {slide.title}
              </h1>
              <p
                className="font-serif text-2xl lg:text-3xl max-w-3xl mx-auto leading-relaxed mb-6"
                dangerouslySetInnerHTML={{ __html: slide.body }}
              />
              <p className="font-serif text-xl text-accent-sage">{slide.callout}</p>
              <div className="mt-12 flex items-center justify-center gap-3 text-sm text-text-muted">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                <span className="tracking-wider font-serif">SENTINEL</span>
                <span className="text-accent-sage">&rarr;</span>
                <span className="text-accent-sage">TRUST</span>
              </div>
            </div>
          ) : (
            <>
              <p className="font-serif text-xs tracking-[0.2em] text-accent-warm uppercase mb-2">
                {slide.subtitle}
              </p>
              <h2 className="font-serif text-3xl lg:text-5xl mb-6 text-text-primary">
                {slide.title}
              </h2>

              {slide.body && (
                <p
                  className="font-serif text-base lg:text-lg text-text-muted max-w-2xl mb-8 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: slide.body }}
                />
              )}

              {slide.items && (
                <ul className="space-y-3 mb-8">
                  {slide.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 font-serif text-base text-text-primary">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-accent-warm shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {slide.callout && (
                <div className="border-l-2 border-accent-warm pl-4 py-2 bg-card">
                  <p className="font-serif text-base text-accent-warm">
                    {slide.callout}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
