import { Check } from "lucide-react";
import { PRICING } from "@/lib/content/pricing";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative border-t border-border bg-surface/30 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Simple pricing"
          title={
            <>
              Start free. <GradientText>Scale when you do.</GradientText>
            </>
          }
          subtitle="Try everything free for 7 days. Cancel anytime — no per-video fees."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PRICING.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 0.08}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-7",
                  tier.highlighted
                    ? "gradient-border border-transparent bg-surface"
                    : "border-border bg-background/50",
                )}
              >
                {tier.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                    Most popular
                  </span>
                )}

                <h3 className="font-display text-lg font-bold text-foreground">
                  {tier.name}
                </h3>
                <div className="mt-3 flex items-end gap-1">
                  <span className="font-display text-4xl font-bold text-foreground">
                    {tier.price}
                  </span>
                  <span className="mb-1 text-sm text-subtle">
                    {tier.cadence}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {tier.blurb}
                </p>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-brand-magenta"
                        aria-hidden
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  href="/login"
                  size="md"
                  variant={tier.highlighted ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  {tier.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-subtle">
          Placeholder pricing shown — final plans and limits to be confirmed.
        </p>
      </div>
    </section>
  );
}
