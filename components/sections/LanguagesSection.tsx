import { LANGUAGES } from "@/lib/content/languages";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Volume2, Captions, Globe } from "lucide-react";

const PILLARS = [
  {
    icon: Volume2,
    title: "Native-sounding dub",
    body: "Voices are re-performed, not just translated — tone and emphasis carry across.",
  },
  {
    icon: Captions,
    title: "Matched subtitles",
    body: "Captions are generated in each language and timed to the dubbed audio.",
  },
  {
    icon: Globe,
    title: "One click to localize",
    body: "Make a video once, then fan it out to every market you publish in.",
  },
];

export function LanguagesSection() {
  return (
    <section id="languages" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Speak to everyone"
          title={
            <>
              Publish in <GradientText>40+ languages</GradientText> from a single
              take.
            </>
          }
          subtitle="Reach audiences you couldn't before. Qwestai dubs your voice, translates your captions, and keeps your message intact in every language."
        />

        {/* pillars */}
        <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-3">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="flex h-full flex-col items-center gap-2 rounded-2xl border border-border bg-surface/50 p-6 text-center">
                  <span className="grid size-10 place-items-center rounded-xl bg-white/5 text-brand-magenta">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-1 font-display text-base font-semibold text-foreground">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* language grid */}
        <Reveal>
          <div className="mt-12 flex flex-wrap justify-center gap-2.5">
            {LANGUAGES.map((lang) => (
              <span
                key={lang.name}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-white/20 hover:text-foreground"
              >
                <span aria-hidden>{lang.flag}</span>
                {lang.name}
              </span>
            ))}
            <span className="inline-flex items-center rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-white">
              + more every month
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
