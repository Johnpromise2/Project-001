import type { Metadata } from "next";
import { StudioForm } from "./StudioForm";

// Internal test harness for the generation pipeline — not part of the public site.
export const metadata: Metadata = {
  title: "Qwestai Studio (internal)",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16 sm:px-8">
      <h1 className="font-display text-3xl font-bold text-foreground">
        Studio <span className="text-subtle">— internal test</span>
      </h1>
      <p className="mt-2 text-sm text-muted">
        Exercises the real pipeline: ElevenLabs narrates your script, then HeyGen
        lip-syncs the chosen avatar to that audio. Each run consumes real
        ElevenLabs and HeyGen credits.
      </p>
      <StudioForm />
    </main>
  );
}
