import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function PillBadge({
  children,
  className,
  dot = true,
}: {
  children: ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted backdrop-blur",
        className,
      )}
    >
      {dot && (
        <span className="size-1.5 rounded-full bg-brand-gradient" aria-hidden />
      )}
      {children}
    </span>
  );
}
