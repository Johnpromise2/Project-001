import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "./SignOutButton";

export const metadata: Metadata = {
  title: "Dashboard — Qwestai",
  robots: { index: false, follow: false },
};

// Always render per-request — this page reads the visitor's own session and
// must never be statically prerendered at build time.
export const dynamic = "force-dynamic";

const STATUS_STYLES: Record<string, string> = {
  completed: "bg-emerald-400/15 text-emerald-300",
  processing: "bg-brand-orange/15 text-brand-amber",
  failed: "bg-red-400/15 text-red-300",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Middleware already redirects unauthenticated requests away from this
  // route — this null-check just keeps TypeScript (and a direct data-fetch
  // race) honest.
  if (!user) return null;

  const { data: videos } = await supabase
    .from("videos")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Your videos
          </h1>
          <p className="mt-1 text-sm text-muted">{user.email}</p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/studio"
            className="rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white"
          >
            New video
          </Link>
          <SignOutButton />
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-3">
        {!videos?.length && (
          <p className="rounded-xl border border-border bg-surface/50 p-6 text-sm text-muted">
            No videos yet — head to the studio to generate your first one.
          </p>
        )}

        {videos?.map((video) => (
          <div
            key={video.id}
            className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface/50 p-4"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {video.script}
              </p>
              <p className="mt-1 text-xs text-subtle">
                {video.format} ·{" "}
                {new Date(video.created_at).toLocaleString()}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                STATUS_STYLES[video.status] ?? "bg-white/10 text-muted"
              }`}
            >
              {video.status}
            </span>
            {video.status === "completed" && video.video_url && (
              <a
                href={video.video_url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-xs font-semibold text-brand-magenta hover:underline"
              >
                Watch
              </a>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
