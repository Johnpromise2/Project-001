import type { LucideIcon } from "lucide-react";
import {
  PenLine,
  Languages,
  UserRound,
  Captions,
  Download,
  Palette,
} from "lucide-react";

export type Feature = {
  id: string;
  index: string;
  title: string;
  headline: string;
  description: string;
  icon: LucideIcon;
};

export const FEATURES: Feature[] = [
  {
    id: "script",
    index: "01",
    title: "AI Script Writer",
    headline: "From topic to shootable script.",
    description:
      "Drop a topic or a link. Qwestai drafts a structured script tuned to your chosen format — interview questions, podcast beats, a story arc, or a news rundown.",
    icon: PenLine,
  },
  {
    id: "voice",
    index: "02",
    title: "Multilingual Voice & Dubbing",
    headline: "One take. Forty languages.",
    description:
      "Generate natural voiceover, then dub the same video into dozens of languages while keeping tone, pacing, and lip-timing intact.",
    icon: Languages,
  },
  {
    id: "avatar",
    index: "03",
    title: "Avatars & Faceless Video",
    headline: "On camera — or not.",
    description:
      "Pick a lifelike AI presenter or go fully faceless with B-roll, motion graphics, and captions. Either way, you never have to film.",
    icon: UserRound,
  },
  {
    id: "captions",
    index: "04",
    title: "Auto Subtitles",
    headline: "Captions in every language.",
    description:
      "Word-accurate, styled subtitles burned in or exported as tracks — automatically translated to match your dubbed audio.",
    icon: Captions,
  },
  {
    id: "brand",
    index: "05",
    title: "Brand & Voice Consistency",
    headline: "Sound like you, every time.",
    description:
      "Lock your fonts, colors, intro, and a reusable voice profile so every video across every language stays unmistakably yours.",
    icon: Palette,
  },
  {
    id: "export",
    index: "06",
    title: "One-Click Export",
    headline: "Ready for every feed.",
    description:
      "Render in vertical, square, or widescreen and export clean files sized for YouTube, TikTok, Reels, Shorts, and podcasts.",
    icon: Download,
  },
];
