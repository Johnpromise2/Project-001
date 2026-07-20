"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* logo */}
        <Link href="#top" className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-brand-gradient shadow-[0_4px_16px_-4px_rgba(240,21,140,0.6)]">
            <Sparkles className="size-4 text-white" aria-hidden />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            {SITE.name}
          </span>
        </Link>

        {/* desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm" href="/login">
            Log in
          </Button>
          <Button size="sm" href="/login">
            Start free week
          </Button>
        </div>

        {/* mobile toggle */}
        <button
          className="grid size-10 place-items-center rounded-lg border border-border text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="border-t border-border bg-background/95 px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:bg-white/5 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2">
            <Button variant="secondary" size="md" href="/login">
              Log in
            </Button>
            <Button size="md" href="/login">
              Start free week
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
