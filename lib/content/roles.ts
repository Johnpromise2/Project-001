import type { LucideIcon } from "lucide-react";
import { Mic, Headphones, BookOpen, Newspaper } from "lucide-react";

export type Role = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  bullets: string[];
  icon: LucideIcon;
};

export const ROLES: Role[] = [
  {
    id: "interviews",
    name: "Interviews",
    tagline: "Two-sided conversations, on demand.",
    description:
      "Generate a host-and-guest interview from a topic or a transcript. Qwestai writes the questions, casts distinct voices, and cuts between speakers.",
    bullets: ["Host + guest voices", "Question generator", "Speaker-aware cuts"],
    icon: Mic,
  },
  {
    id: "podcasts",
    name: "Podcasts",
    tagline: "Full episodes without a studio.",
    description:
      "Turn notes or an article into a natural, back-and-forth podcast episode with intro, chapters, and an audiogram-ready video version.",
    bullets: ["Chaptered episodes", "Audiogram video", "Intro & outro"],
    icon: Headphones,
  },
  {
    id: "storytelling",
    name: "Storytelling",
    tagline: "Narratives that hold attention.",
    description:
      "Craft a narrated story with a clear arc, matched B-roll, and mood-driven pacing — perfect for explainers, case studies, and shorts.",
    bullets: ["Story arc builder", "Matched B-roll", "Mood pacing"],
    icon: BookOpen,
  },
  {
    id: "news",
    name: "News Report",
    tagline: "Breaking stories, presenter-ready.",
    description:
      "Summarize a source into a crisp, anchor-style news segment with lower-thirds, headlines, and a professional presenter delivery.",
    bullets: ["Anchor presenter", "Lower-thirds", "Source summarizing"],
    icon: Newspaper,
  },
];
