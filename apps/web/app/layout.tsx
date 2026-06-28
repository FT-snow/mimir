import type { Metadata } from "next";
import { Fraunces, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
import { ChatProvider } from "@/stores/chat-store";
import { WorkspaceProvider } from "@/stores/workspace-store";
import { CommandPalette } from "@/components/ui/command-palette";
import { ConvexClientProvider } from "@/components/convex-provider";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Research Mesh Engine",
  description: "AI-powered research operating system — transform papers into living knowledge networks",
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased dark ${fraunces.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="h-full overflow-hidden bg-bg-primary text-text-primary font-sans">
        <ConvexClientProvider>
          <WorkspaceProvider>
            <ChatProvider>
              <AppShell>
                {children}
              </AppShell>
              <CommandPalette />
            </ChatProvider>
          </WorkspaceProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
