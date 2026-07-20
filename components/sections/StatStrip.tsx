const STATS = [
  { value: "40+", label: "Languages for voice & subtitles" },
  { value: "4", label: "Purpose-built video formats" },
  { value: "10×", label: "Faster than filming & editing" },
  { value: "0", label: "Cameras, crews, or edit bays" },
];

export function StatStrip() {
  return (
    <section className="border-y border-border bg-surface/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden px-5 sm:px-8 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-2 px-4 py-10 text-center"
          >
            <span className="font-display text-4xl font-bold text-gradient sm:text-5xl">
              {stat.value}
            </span>
            <span className="max-w-[16ch] text-xs font-medium uppercase tracking-wide text-subtle">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
