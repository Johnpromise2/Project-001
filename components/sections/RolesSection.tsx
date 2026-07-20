import { Check } from "lucide-react";
import { ROLES } from "@/lib/content/roles";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function RolesSection() {
  return (
    <section
      id="formats"
      className="relative border-y border-border bg-surface/30 py-24 sm:py-32"
    >
      <div
        className="brand-glow pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 opacity-40 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Four ways to tell it"
          title={
            <>
              Pick a format built for{" "}
              <GradientText>your kind of story.</GradientText>
            </>
          }
          subtitle="Every format ships with its own script logic, voices, and pacing — so the output actually sounds like the thing it's meant to be."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {ROLES.map((role, i) => {
            const Icon = role.icon;
            return (
              <Reveal key={role.id} delay={(i % 2) * 0.1}>
                <div className="gradient-border group relative flex h-full flex-col rounded-2xl border border-border bg-background/60 p-7 transition-transform hover:-translate-y-1">
                  <div className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white shadow-[0_8px_24px_-8px_rgba(240,21,140,0.6)]">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">
                        {role.name}
                      </h3>
                      <p className="text-sm font-medium text-brand-magenta">
                        {role.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted">
                    {role.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {role.bullets.map((b) => (
                      <li
                        key={b}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/5 px-3 py-1 text-xs font-medium text-muted"
                      >
                        <Check className="size-3 text-brand-magenta" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
