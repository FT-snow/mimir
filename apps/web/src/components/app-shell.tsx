import { NavBar, TabBar } from "@/components/nav-bar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only z-50 bg-primary px-4 py-2 text-sm text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      <NavBar />
      <main id="content" tabIndex={-1} className="flex flex-1 flex-col pb-(--tabs) outline-none">
        {children}
      </main>
      <TabBar />
    </div>
  );
}
