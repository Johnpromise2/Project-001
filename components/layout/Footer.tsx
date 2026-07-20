import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SITE } from "@/lib/constants";

const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Formats", href: "#formats" },
      { label: "Languages", href: "#languages" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    heading: "Formats",
    links: [
      { label: "Interviews", href: "#formats" },
      { label: "Podcasts", href: "#formats" },
      { label: "Storytelling", href: "#formats" },
      { label: "News Report", href: "#formats" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <Link href="#top" className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-brand-gradient">
                <Sparkles className="size-4 text-white" aria-hidden />
              </span>
              <span className="font-display text-lg font-bold tracking-tight">
                {SITE.name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Turn a topic into finished interviews, podcasts, storytelling, and
              news videos — in any language.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">
                {col.heading}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="hover:text-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
