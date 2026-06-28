"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const navItems = [
  { name: "Home", url: "/" },
  { name: "Dashboard", url: "/dashboard" },
  { name: "Graph", url: "/graph" },
  { name: "AI", url: "/ai" },
  { name: "Notebooks", url: "/notebooks" },
];

export function NavBarDemo() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg-primary/80 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-8 h-12 flex items-center justify-between">
        <Link href="/" className="font-serif text-sm text-text-primary hover:text-accent-warm transition-colors">
          mimir
        </Link>
        <div className="flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.url;
            return (
              <Link
                key={item.name}
                href={item.url}
                className={`text-xs uppercase tracking-widest transition-colors duration-200 ${
                  isActive
                    ? "text-text-primary"
                    : "text-text-muted hover:text-text-secondary"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
