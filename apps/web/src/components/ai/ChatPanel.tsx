"use client";

import React, { useState, useRef, useEffect } from "react";
import { useChatStore } from "@/stores/chat-store";
import { LitReviewOutput } from "./LitReviewOutput";
import { apiClient } from "@/lib/api";

export const ChatPanel = () => {
  const { state, sendMessage, dispatch } = useChatStore();
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"chat" | "review">("chat");
  const [topic, setTopic] = useState("");
  const [depth, setDepth] = useState<"brief" | "detailed">("brief");
  const [generating, setGenerating] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [state.messages]);

  const handleSend = () => {
    if (!input.trim() || state.isLoading) return;
    sendMessage(input.trim());
    setInput("");
  };

  const generateReview = async () => {
    if (!topic.trim()) return;
    setGenerating(true);
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const response = await apiClient.post("/api/chat", {
        message: `Generate a ${depth} literature review on: ${topic}`,
      });

      dispatch({
        type: "ADD_MESSAGE",
        payload: {
          id: Date.now().toString(),
          role: "assistant",
          content: response.message || `Here is a ${depth} literature review on "${topic}"...`,
          citations: [
            { id: "1", title: topic, snippet: "Literature review generated based on your query." },
          ],
        },
      });
    } catch {
      setSendError("Failed to send message");
      setTimeout(() => setSendError(null), 4000);
      dispatch({
        type: "ADD_MESSAGE",
        payload: {
          id: Date.now().toString(),
          role: "assistant",
          content: `Here is a ${depth} literature review on "${topic}"...`,
        },
      });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
      setGenerating(false);
      setMode("chat");
    }
  };

  if (state.messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-4">
        <p className="text-text-muted text-sm mb-6">
          Ask a question about papers in your graph.
        </p>

        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setMode("chat")}
            className={`text-xs uppercase tracking-widest px-3 py-1.5 transition-all ${
              mode === "chat"
                ? "border border-text-muted/30 text-text-primary"
                : "text-text-muted hover:text-text-secondary"
            }`}
          >
            Chat
          </button>
          <button
            onClick={() => setMode("review")}
            className={`text-xs uppercase tracking-widest px-3 py-1.5 transition-all ${
              mode === "review"
                ? "border border-text-muted/30 text-text-primary"
                : "text-text-muted hover:text-text-secondary"
            }`}
          >
            Lit Review
          </button>
        </div>

        {mode === "chat" ? (
          <div className="flex gap-2 w-full max-w-lg">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask about papers in your graph..."
              className="flex-1 h-11 px-4 bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-warm/50"
              disabled={state.isLoading}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || state.isLoading}
              className="px-4 h-11 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 w-full max-w-lg">
            {sendError && (
              <p className="text-[10px] text-accent-warm text-center">{sendError}</p>
            )}
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") generateReview();
              }}
              placeholder="Enter research topic..."
              className="w-full h-11 px-4 bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-warm/50"
            />
            <div className="flex gap-2">
              <select
                value={depth}
                onChange={(e) => setDepth(e.target.value as "brief" | "detailed")}
                className="flex-1 h-11 px-4 bg-card border border-border text-sm text-text-primary focus:outline-none focus:border-accent-warm/50"
              >
                <option value="brief" className="bg-bg-primary">
                  Brief overview
                </option>
                <option value="detailed" className="bg-bg-primary">
                  Detailed review
                </option>
              </select>
              <button
                onClick={generateReview}
                disabled={!topic.trim() || generating}
                className="px-5 h-11 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all text-xs uppercase tracking-widest disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {generating ? "Generating..." : "Generate"}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {state.messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {message.role === "user" ? (
              <div className="max-w-[80%] p-3 border border-border bg-card text-text-primary text-sm whitespace-pre-wrap">
                {message.content}
              </div>
            ) : (
              <div className="max-w-[80%] border border-border bg-card">
                <div className="p-3">
                  <p className="text-sm text-text-primary whitespace-pre-wrap">
                    {message.content}
                  </p>
                  {message.citations && (
                    <LitReviewOutput citations={message.citations} />
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
        {state.isLoading && (
          <div className="flex justify-start">
            <div className="border border-border bg-card p-3">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 bg-text-muted animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-text-muted animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-text-muted animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-border p-4">
        <div className="flex gap-2 max-w-4xl mx-auto w-full">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask about papers in your graph..."
            className="flex-1 h-11 px-4 bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-warm/50"
            disabled={state.isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || state.isLoading}
            className="px-4 h-11 border border-border text-text-muted hover:text-text-primary hover:border-text-muted/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
        {sendError && (
          <p className="text-[10px] text-accent-warm text-center mt-2">{sendError}</p>
        )}
      </div>
    </div>
  );
};
