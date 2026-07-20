export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  featured?: boolean;
};

// NOTE: Illustrative placeholder testimonials. Replace with real, verified
// customer quotes before launch.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I record one interview and Qwestai ships it in six languages by lunch. My channel finally feels global instead of just English-first.",
    name: "Alex R.",
    role: "Podcast Host",
    featured: true,
  },
  {
    quote:
      "The news-report format is unreal. I paste a source, pick a presenter, and I've got an anchor-style segment ready before my coffee's cold.",
    name: "Priya N.",
    role: "Independent Journalist",
  },
  {
    quote:
      "Faceless storytelling used to take me a full weekend to edit. Now it's a topic in, a finished short out. My output tripled.",
    name: "Marco D.",
    role: "Faceless YouTube Creator",
  },
  {
    quote:
      "Dubbing kept our tone consistent across markets. Our Spanish and Portuguese audiences finally hear the same brand voice.",
    name: "Sofia M.",
    role: "Content Lead",
  },
  {
    quote:
      "I run a two-person studio. Qwestai basically added a scriptwriter, a voice actor, and an editor to the team overnight.",
    name: "Daniel K.",
    role: "Studio Founder",
  },
  {
    quote:
      "The auto-subtitles alone are worth it — accurate, on-brand, and translated to match the dub. No more caption cleanup.",
    name: "Amara O.",
    role: "Educator & Creator",
  },
  {
    quote:
      "I turned a backlog of blog posts into a weekly podcast without ever touching a mic. The chaptering is genuinely good.",
    name: "Leah T.",
    role: "Newsletter Writer",
  },
  {
    quote:
      "Being able to switch a video between vertical and widescreen at export saved my whole cross-platform workflow.",
    name: "Hugo B.",
    role: "Short-form Strategist",
  },
];
