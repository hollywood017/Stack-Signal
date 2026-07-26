"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/cn";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main navigation"
        className={cn(
          "flex items-center justify-between px-5 py-4 transition-all duration-300 md:px-10",
          scrolled
            ? "border-b border-cyan/15 bg-navy/85 shadow-[0_8px_24px_-12px_rgba(6,13,26,0.55)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <a href="/#top" aria-label="Stack & Signal — home">
          <Logo variant="nav" tone="light" />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-offwhite/70 transition-colors hover:text-cyan"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href="/#contact"
            className="group inline-flex items-center gap-2 bg-burn px-5 py-2.5 font-body text-sm font-bold text-void shadow-glow-burn transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            Get a fixed quote
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          className="text-offwhite lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col items-center justify-center gap-7 bg-void/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        {NAV_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-display text-3xl tracking-wide text-offwhite transition-colors hover:text-cyan"
          >
            {l.label}
          </a>
        ))}
        <a
          href="/#contact"
          onClick={() => setOpen(false)}
          className="mt-4 inline-flex items-center gap-2 bg-burn px-7 py-3.5 font-body text-base font-bold text-void shadow-glow-burn"
        >
          Get a fixed quote
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}
