"use client";

import { useSearchParams } from "next/navigation";
import React, { useState, useRef, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { fieldClass } from "@/components/page";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/stores/chat-store";

const starters = [
  "What problem did the Transformer solve that recurrent networks had?",
  "How do graph neural networks pass information between nodes?",
  "Compare BERT and GPT as ways to pre-train a language model.",
];

export const ChatPanel = () => {
  const { state, sendMessage, retry } = useChatStore();
  const prefill = useSearchParams().get("q") ?? "";
  const [input, setInput] = useState(prefill);
  const [mode, setMode] = useState<"chat" | "review">("chat");
  const [depth, setDepth] = useState<"brief" | "detailed">("brief");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const empty = state.messages.length === 0;

  useEffect(() => {
    if (!empty) bottomRef.current?.scrollIntoView({ block: "end" });
  }, [empty, state.messages, state.isLoading, state.failed]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || state.isLoading) return;
    sendMessage(mode === "review" ? `Generate a ${depth} literature review on: ${text}` : text);
    setInput("");
    setMode("chat");
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 md:px-8">
      <div className={cn("flex-1", empty ? "flex flex-col justify-end pb-6 pt-10 md:justify-center" : "pb-8 pt-8")}>
        <h1 className={cn("font-serif text-[1.75rem] leading-tight", !empty && "sr-only")}>
          {empty ? "Ask about the papers in your graph" : "Assistant"}
        </h1>
        {empty && (
          <>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-text-secondary">
              Answers draw on passages from the graph and list the ones they used. Check important claims against the paper.
            </p>
            <h2 className="mb-1 mt-10 text-sm font-medium">Questions to start with</h2>
            <ul>
              {starters.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => { setMode("chat"); setInput(s); inputRef.current?.focus(); }}
                    className="min-h-11 w-full border-b border-border py-2.5 text-left text-sm leading-snug text-text-secondary transition-colors hover:text-text-primary"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        <div aria-live="polite" className="space-y-8">
          {state.messages.map((message) =>
            message.role === "user" ? (
              <p key={message.id} className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap rounded-md bg-surface px-4 py-2.5 text-base leading-relaxed">
                <span className="sr-only">You: </span>
                {message.content}
              </p>
            ) : (
              <div key={message.id}>
                <span className="sr-only">Assistant: </span>
                <p className="whitespace-pre-wrap text-base leading-relaxed">{message.content}</p>
                <Sources sources={message.sources} />
              </div>
            )
          )}
          {state.isLoading && <p className="animate-pulse text-sm text-text-muted">Reading the graph and writing an answer…</p>}
          {state.failed && !state.isLoading && (
            <div role="alert" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <span className="text-accent-terracotta">The assistant did not answer. It may be unavailable right now.</span>
              <Button variant="outline" onClick={retry}>Ask again</Button>
            </div>
          )}
        </div>
        <div ref={bottomRef} className="scroll-mb-48" />
      </div>

      <form onSubmit={handleSubmit} className="sticky bottom-(--tabs) bg-bg-primary pb-4 pt-2 md:pb-8">
        <div className="mb-2 flex items-center gap-4">
          <div role="group" aria-label="Kind of answer" className="flex gap-4">
            {([["chat", "Question"], ["review", "Literature review"]] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={mode === key}
                onClick={() => setMode(key)}
                className={cn(
                  "h-11 border-b-2 text-sm transition-colors md:h-9",
                  mode === key ? "border-accent-warm text-text-primary" : "border-transparent text-text-muted hover:text-text-primary"
                )}
              >
                {label}
              </button>
            ))}
          </div>
          {mode === "review" && (
            <select
              value={depth}
              onChange={(e) => setDepth(e.target.value as "brief" | "detailed")}
              aria-label="Length"
              className={cn(fieldClass, "ml-auto h-11 w-auto md:h-9")}
            >
              <option value="brief">Brief</option>
              <option value="detailed">Detailed</option>
            </select>
          )}
        </div>
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            rows={2}
            placeholder={mode === "review" ? "Topic to review" : "Ask a question"}
            aria-label={mode === "review" ? "Topic to review" : "Your question"}
            className={cn(fieldClass, "resize-none py-2.5 leading-relaxed md:text-base")}
          />
          <Button type="submit" className="size-11" aria-label="Send" disabled={!input.trim() || state.isLoading}>
            <ArrowUp strokeWidth={1.75} />
          </Button>
        </div>
      </form>
    </div>
  );
};

function Sources({ sources }: { sources?: { id: string; text: string }[] }) {
  const passages = (sources ?? []).filter((s) => s.text);
  if (passages.length === 0) {
    return <p className="mt-3 text-sm text-text-muted">No passages from the graph were used for this answer.</p>;
  }
  return (
    <details className="mt-3 text-sm">
      <summary className="w-fit py-1 text-text-muted hover:text-text-primary">
        {passages.length} {passages.length === 1 ? "passage" : "passages"} used
      </summary>
      <ul className="mt-2 space-y-3 border-l-2 border-control pl-4">
        {passages.map((s, i) => (
          <li key={s.id || i} className="leading-relaxed text-text-secondary">{s.text}</li>
        ))}
      </ul>
    </details>
  );
}
