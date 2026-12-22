import { cn } from "@/lib/utils";

export function Page({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 pb-16 pt-8 md:px-8 md:pt-10", className)}>{children}</div>;
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
      <div className="min-w-0">
        <h1 className="font-serif text-[1.75rem] leading-tight text-text-primary">{title}</h1>
        {description && <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-text-muted">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

/** Empty, error and not-found states share one frame so they never look like a broken page. */
export function StateMessage({
  title,
  children,
  action,
  tone = "neutral",
  className,
}: {
  title: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  tone?: "neutral" | "error";
  className?: string;
}) {
  return (
    <div
      role={tone === "error" ? "alert" : undefined}
      className={cn("rounded-md border border-dashed border-control px-5 py-8 md:px-8", className)}
    >
      <p className={cn("font-medium", tone === "error" ? "text-accent-terracotta" : "text-text-primary")}>{title}</p>
      {children && <div className="mt-1 max-w-[65ch] text-sm leading-relaxed text-text-secondary">{children}</div>}
      {action && <div className="mt-5 flex flex-wrap gap-2">{action}</div>}
    </div>
  );
}

export function Bar({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block animate-pulse rounded-sm bg-surface", className)} />;
}

export const fieldClass =
  "w-full rounded-md border border-control bg-bg-secondary px-3 text-base text-text-primary placeholder:text-text-muted transition-colors hover:border-text-muted focus-visible:border-accent-warm focus-visible:outline-1 focus-visible:outline-offset-0 md:text-sm";
