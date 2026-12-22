import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
import { ChatProvider } from "@/stores/chat-store";
import { WorkspaceProvider } from "@/stores/workspace-store";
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
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Mimir: Research Mesh Engine",
    template: "%s | Mimir",
  },
  description: "A research workspace: search papers, follow the links between them in a 3D graph, and keep notebooks with an AI assistant.",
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

export const viewport: Viewport = {
  themeColor: "#0C0B0A",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`antialiased dark ${fraunces.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-dvh bg-bg-primary text-text-primary font-sans">
        <ConvexClientProvider>
          <WorkspaceProvider>
            <ChatProvider>
              <AppShell>
                {children}
              </AppShell>
            </ChatProvider>
          </WorkspaceProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
