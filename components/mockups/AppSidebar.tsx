import {
  Sparkles,
  Mic,
  Headphones,
  BookOpen,
  Newspaper,
  Languages,
  LayoutGrid,
  Download,
} from "lucide-react";
import { cn } from "@/lib/cn";

const ITEMS = [
  { label: "Create", icon: Sparkles, active: true },
  { label: "Interviews", icon: Mic },
  { label: "Podcasts", icon: Headphones },
  { label: "Storytelling", icon: BookOpen },
  { label: "News Report", icon: Newspaper },
  { label: "Languages", icon: Languages },
  { label: "Templates", icon: LayoutGrid },
  { label: "Export", icon: Download },
];

export function AppSidebar() {
  return (
    <nav className="hidden w-44 shrink-0 flex-col gap-1 border-r border-white/5 bg-black/20 p-3 sm:flex">
      {ITEMS.map(({ label, icon: Icon, active }) => (
        <div
          key={label}
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors",
            active
              ? "bg-brand-gradient text-white shadow-[0_4px_16px_-4px_rgba(255,61,154,0.6)]"
              : "text-subtle",
          )}
        >
          <Icon className="size-3.5 shrink-0" aria-hidden />
          <span>{label}</span>
        </div>
      ))}
    </nav>
  );
}
