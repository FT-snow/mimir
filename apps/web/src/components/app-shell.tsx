"use client";

import { usePathname } from "next/navigation";
import { NavBarDemo } from "@/components/nav-bar-demo";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/") {
    return <>{children}</>;
  }

  if (pathname.startsWith("/graph")) {
    return <>{children}</>;
  }

  return (
    <div className="h-screen w-full relative flex flex-col">
      <NavBarDemo />
      <div className="flex-1 overflow-y-auto pt-12 min-h-0">
        {children}
      </div>
    </div>
  );
}
