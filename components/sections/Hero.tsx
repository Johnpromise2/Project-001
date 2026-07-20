"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { PillBadge } from "@/components/ui/PillBadge";
import { GradientText } from "@/components/ui/GradientText";
import { Button } from "@/components/ui/Button";
import { AppPreview } from "@/components/mockups/AppPreview";

const FORMAT_WORDS = ["interviews", "podcasts", "stories", "news"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-14 pb-20 sm:pt-20">
      {/* ambient glows */}
      <div
        className="brand-glow pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 opacity-70 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-brand-orange/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        {/* copy */}
        <div className="flex flex-col items-start">
          <PillBadge>AI video studio for creators</PillBadge>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.2rem]">
            Create{" "}
            <span className="relative inline-flex h-[1.1em] overflow-hidden align-bottom">
              <span className="text-gradient">
                {FORMAT_WORDS[0]}
              </span>
            </span>
            <br />
            in <GradientText>any language.</GradientText>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Drop a topic. Pick a format — interview, podcast, story, or news
            report. Walk away with a finished, subtitled video, ready to publish
            in dozens of languages. No camera, no crew, no edit bay.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#pricing" size="lg">
              Start free week
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button href="#how" size="lg" variant="secondary">
              See how it works
            </Button>
          </div>

          {/* rating */}
          <div className="mt-8 flex items-center gap-3">
            <div className="flex" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="size-4 fill-brand-amber text-brand-amber"
                />
              ))}
            </div>
            <p className="text-sm text-muted">
              <span className="font-semibold text-foreground">4.9/5</span> from
              early creators shipping faster
            </p>
          </div>
        </div>

        {/* mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="animate-float">
            <AppPreview />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
