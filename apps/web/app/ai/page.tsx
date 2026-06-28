"use client";

import { ChatPanel } from "@/components/ai/ChatPanel";

export default function AIPage() {
  return (
    <div className="flex flex-col h-screen w-full bg-bg-primary">
      <ChatPanel />
    </div>
  );
}
