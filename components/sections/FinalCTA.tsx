import { ArrowRight } from "lucide-react";
import { PillBadge } from "@/components/ui/PillBadge";
import { GradientText } from "@/components/ui/GradientText";
import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section id="how" className="relative overflow-hidden py-28">
      <div
        className="brand-glow pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 opacity-60 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-8">
        <PillBadge>Free 7-day trial · Cancel anytime</PillBadge>
        <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
          Make your next video <GradientText>in any language</GradientText> —
          in minutes.
        </h2>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Bring a topic. Qwestai brings the script, the voice, the visuals, and
          the subtitles. Your audience — everywhere — does the rest.
        </p>
        <div className="mt-9">
          <Button href="#pricing" size="lg">
            Start free week
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
}
