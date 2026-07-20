import { Sparkles, Plus } from "lucide-react";
import { AppSidebar } from "./AppSidebar";
import { DraftCard, type Draft } from "./DraftCard";

const DRAFTS: Draft[] = [
  {
    title: "The Future of Solo Creators",
    format: "Interview",
    langs: "EN → ES, FR",
    duration: "4:12",
    status: "Ready",
    gradient: "bg-[linear-gradient(135deg,#f0158c,#ff6b4a)]",
  },
  {
    title: "Weekly AI News Rundown",
    format: "News Report",
    langs: "EN → DE",
    duration: "2:48",
    status: "Rendering",
    gradient: "bg-[linear-gradient(135deg,#7a5cff,#f0158c)]",
  },
  {
    title: "How I Built My Studio",
    format: "Storytelling",
    langs: "EN → PT, HI",
    duration: "6:30",
    status: "Dubbing",
    gradient: "bg-[linear-gradient(135deg,#ff6b4a,#ff9e5c)]",
  },
];

export function AppPreview() {
  return (
    <div className="gradient-border overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
      {/* top chrome */}
      <div className="flex items-center justify-between border-b border-white/5 bg-black/20 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="grid size-5 place-items-center rounded-md bg-brand-gradient">
            <Sparkles className="size-3 text-white" aria-hidden />
          </span>
          <span className="font-display text-xs font-semibold tracking-tight">
            Qwestai Studio
          </span>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
        </div>
      </div>

      <div className="flex">
        <AppSidebar />

        {/* main panel */}
        <div className="min-w-0 flex-1 p-4">
          {/* topic prompt */}
          <div className="mb-3">
            <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-subtle">
              Topic
            </label>
            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2.5">
              <span className="text-xs text-foreground">
                how solo creators go global in 2026
              </span>
              <span className="ml-0.5 inline-block h-3.5 w-px animate-pulse bg-brand-pink" />
              <span className="ml-auto flex items-center gap-1 rounded-lg bg-brand-gradient px-2.5 py-1 text-[10px] font-semibold text-white">
                <Plus className="size-3" aria-hidden />
                Generate
              </span>
            </div>
          </div>

          {/* drafts */}
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-subtle">
              Recent drafts
            </span>
            <span className="text-[10px] text-subtle">3 videos</span>
          </div>
          <div className="flex flex-col gap-2">
            {DRAFTS.map((d) => (
              <DraftCard key={d.title} draft={d} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
