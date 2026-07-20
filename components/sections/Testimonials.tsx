import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/content/testimonials";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-gradient text-xs font-bold text-white">
      {initials}
    </span>
  );
}

export function Testimonials() {
  const featured = TESTIMONIALS.find((t) => t.featured);
  const rest = TESTIMONIALS.filter((t) => !t.featured);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Loved by creators"
          title={
            <>
              Creators are already{" "}
              <GradientText>shipping more.</GradientText>
            </>
          }
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {/* featured */}
          {featured && (
            <Reveal className="lg:col-span-3">
              <figure className="gradient-border relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-8 sm:p-10">
                <Quote
                  className="absolute right-8 top-8 size-16 text-white/5"
                  aria-hidden
                />
                <blockquote className="relative max-w-3xl font-display text-2xl font-medium leading-snug text-foreground sm:text-3xl">
                  “{featured.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Avatar name={featured.name} />
                  <span className="text-sm">
                    <span className="font-semibold text-foreground">
                      {featured.name}
                    </span>
                    <span className="text-muted"> · {featured.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          )}

          {/* wall */}
          {rest.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.06}>
              <figure
                className={cn(
                  "flex h-full flex-col rounded-2xl border border-border bg-surface/50 p-6",
                )}
              >
                <blockquote className="flex-1 text-sm leading-relaxed text-muted">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <Avatar name={t.name} />
                  <span className="text-sm">
                    <span className="font-semibold text-foreground">
                      {t.name}
                    </span>
                    <span className="block text-xs text-subtle">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-subtle">
          Illustrative quotes shown for layout — real creator stories coming
          soon.
        </p>
      </div>
    </section>
  );
}
