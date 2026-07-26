import Logo from "./Logo";
import { NAV_LINKS, SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="band-deep relative overflow-hidden bg-void text-offwhite">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 -top-px h-24 opacity-50"
        style={{ background: "linear-gradient(180deg, rgb(0 194 255 / 0.07) 0%, transparent 100%)" }}
        aria-hidden
      />
      <div
        className="signal-arcs absolute inset-0 [--arc-x:50%] [--arc-y:130%]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="/#top" aria-label="Stack & Signal — back to top">
              <Logo variant="footer" tone="light" />
            </a>
            <p className="mt-5 font-display text-3xl leading-[0.95] md:text-4xl">
              {SITE.tagline
                .split(/(?<=\.)\s+/)
                .map((line, i) => (
                  <span key={line} className={i === 0 ? "block text-offwhite/80" : "block text-cyan"}>
                    {line}
                  </span>
                ))}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-offwhite/55 transition-colors hover:text-cyan"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="/#contact"
            className="group inline-flex items-center gap-2 self-start border border-cyan/30 px-5 py-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-cyan transition-colors hover:bg-cyan hover:text-void"
          >
            Start a project
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-offwhite/10 pt-7 md:flex-row md:items-center">
          <p className="text-xs text-offwhite/60">
            &copy; {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="/privacy"
              className="font-mono text-xs text-offwhite/60 transition-colors hover:text-cyan"
            >
              Privacy
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="font-mono text-xs text-offwhite/60 transition-colors hover:text-cyan"
            >
              {SITE.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
