import { Play } from "lucide-react";
import { cn } from "@/lib/cn";

export type Draft = {
  title: string;
  format: string;
  langs: string;
  duration: string;
  status: "Ready" | "Rendering" | "Dubbing";
  gradient: string;
};

const STATUS_STYLES: Record<Draft["status"], string> = {
  Ready: "bg-emerald-400/15 text-emerald-300",
  Rendering: "bg-brand-orange/15 text-brand-amber",
  Dubbing: "bg-brand-pink/15 text-brand-magenta",
};

export function DraftCard({ draft }: { draft: Draft }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-2.5">
      {/* thumbnail */}
      <div
        className={cn(
          "relative grid size-14 shrink-0 place-items-center rounded-lg",
          draft.gradient,
        )}
      >
        <Play className="size-4 fill-white/90 text-white/90" aria-hidden />
      </div>

      {/* meta */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-xs font-semibold text-foreground">
            {draft.title}
          </p>
          <span
            className={cn(
              "shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide",
              STATUS_STYLES[draft.status],
            )}
          >
            {draft.status}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-2 text-[10px] text-subtle">
          <span className="rounded bg-white/5 px-1.5 py-0.5 font-medium text-muted">
            {draft.format}
          </span>
          <span className="rounded bg-white/5 px-1.5 py-0.5 font-medium text-muted">
            {draft.langs}
          </span>
          <span>{draft.duration}</span>
        </div>
      </div>
    </div>
  );
}
