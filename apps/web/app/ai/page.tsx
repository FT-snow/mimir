import { Suspense } from "react";
import { ChatPanel } from "@/components/ai/ChatPanel";

export default function AIPage() {
  return (
    <Suspense>
      <ChatPanel />
    </Suspense>
  );
}
