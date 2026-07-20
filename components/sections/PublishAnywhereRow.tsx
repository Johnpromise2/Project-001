import {
  MonitorPlay,
  Music2,
  Camera,
  Podcast,
  Radio,
  Users,
} from "lucide-react";

// lucide-react no longer ships brand marks (trademark), so we pair each
// platform wordmark with a neutral media icon.
const PLATFORMS = [
  { name: "YouTube", icon: MonitorPlay },
  { name: "TikTok", icon: Music2 },
  { name: "Instagram", icon: Camera },
  { name: "Spotify", icon: Podcast },
  { name: "Twitch", icon: Radio },
  { name: "Facebook", icon: Users },
];

export function PublishAnywhereRow() {
  // Duplicate the list so the marquee can loop seamlessly.
  const items = [...PLATFORMS, ...PLATFORMS];

  return (
    <section className="border-y border-border bg-surface/30 py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-subtle">
          Exports sized for every platform you publish to
        </p>

        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="marquee-track gap-12">
            {items.map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={`${p.name}-${i}`}
                  className="flex shrink-0 items-center gap-2.5 text-muted"
                >
                  <Icon className="size-6" aria-hidden />
                  <span className="font-display text-lg font-semibold">
                    {p.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
