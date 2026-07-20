export type PricingTier = {
  id: string;
  name: string;
  // NOTE: Placeholder pricing. Confirm real numbers before launch.
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export const PRICING: PricingTier[] = [
  {
    id: "starter",
    name: "Creator",
    price: "$19",
    cadence: "/mo",
    blurb: "For solo creators getting a consistent video habit off the ground.",
    features: [
      "30 finished videos / mo",
      "10 languages",
      "AI script writer",
      "Auto subtitles",
      "720p exports",
    ],
    cta: "Start free week",
  },
  {
    id: "pro",
    name: "Pro",
    price: "$49",
    cadence: "/mo",
    blurb: "For creators publishing across formats and markets every week.",
    features: [
      "150 finished videos / mo",
      "All 40+ languages",
      "AI avatars & voices",
      "Brand & voice profiles",
      "1080p + vertical exports",
      "Priority rendering",
    ],
    cta: "Start free week",
    highlighted: true,
  },
  {
    id: "studio",
    name: "Studio",
    price: "$149",
    cadence: "/mo",
    blurb: "For teams and agencies producing at scale for many clients.",
    features: [
      "Unlimited videos",
      "All 40+ languages",
      "Team seats & shared brand kits",
      "4K exports",
      "API access (coming soon)",
    ],
    cta: "Talk to us",
  },
];
