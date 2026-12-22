"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, MessageSquareText, NotebookPen, Search, Settings, Waypoints } from "lucide-react";
import { CommandPalette } from "@/components/ui/command-palette";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { name: "Search", url: "/search", icon: Search },
  { name: "Graph", url: "/graph", icon: Waypoints },
  { name: "Notebooks", url: "/notebooks", icon: NotebookPen },
  { name: "Assistant", url: "/ai", icon: MessageSquareText },
];

function isActive(pathname: string, url: string) {
  return pathname === url || pathname.startsWith(`${url}/`);
}

export function NavBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 h-(--header) border-b border-border bg-bg-primary">
      <div className="mx-auto flex h-full max-w-6xl items-center gap-8 px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-serif text-lg text-text-primary" aria-label="Mimir, home">
          <MimirMark />
          Mimir
        </Link>
        <nav aria-label="Main" className="hidden h-full items-center gap-6 md:flex">
          {navItems.map((item) => {
            const active = isActive(pathname, item.url);
            return (
              <Link
                key={item.name}
                href={item.url}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "-mb-px flex h-[calc(100%+1px)] items-center border-b-2 text-sm transition-colors",
                  active
                    ? "border-accent-warm text-text-primary"
                    : "border-transparent text-text-muted hover:text-text-primary"
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <CommandPalette />
          <Link
            href="/settings"
            aria-label="Settings"
            aria-current={pathname === "/settings" ? "page" : undefined}
            className={cn(
              "flex size-11 items-center justify-center rounded-md transition-colors hover:text-text-primary md:size-9",
              pathname === "/settings" ? "text-text-primary" : "text-text-muted"
            )}
          >
            <Settings className="size-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function TabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 grid h-(--tabs) grid-cols-5 border-t border-border bg-bg-primary pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {navItems.map((item) => {
        const active = isActive(pathname, item.url);
        const Icon = item.icon;
        return (
          <Link
            key={item.name}
            href={item.url}
            aria-current={active ? "page" : undefined}
            className={cn(
              "-mt-px flex flex-col items-center justify-center gap-1 border-t-2 text-xs",
              active ? "border-accent-warm text-text-primary" : "border-transparent text-text-muted"
            )}
          >
            <Icon className="size-[18px]" strokeWidth={1.5} aria-hidden />
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}

function MimirMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden className="text-accent-warm">
      <path d="M3 16V5l7 7 7-7v11" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <g fill="currentColor">
        <circle cx="3" cy="16" r="1.75" /><circle cx="3" cy="5" r="1.75" /><circle cx="10" cy="12" r="2.5" />
        <circle cx="17" cy="5" r="1.75" /><circle cx="17" cy="16" r="1.75" />
      </g>
    </svg>
  );
}
