import { FEATURES } from "@/lib/content/features";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function FeatureGrid() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Everything in one studio"
          title={
            <>
              One idea in. A <GradientText>finished video</GradientText> out.
            </>
          }
          subtitle="Script, voice, visuals, subtitles, and export — the whole production pipeline, handled by AI so you can stay in creative mode."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.id} delay={(i % 3) * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface/50 p-6 transition-colors hover:border-white/15">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-white/5 text-brand-magenta transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-display text-sm font-semibold text-subtle">
                      {feature.index}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {feature.headline}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-brand-magenta/80">
                    {feature.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
