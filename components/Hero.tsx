"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, Lock, UserCheck, FileText } from "lucide-react";
import BrowserFrame from "./BrowserFrame";
import { HERO, WORK } from "@/lib/constants";

const TRUST_ICONS = { Clock, Lock, UserCheck, FileText } as const;

const EXPO = [0.16, 1, 0.3, 1] as const;

// Billboard line reveal — masked wipe, not a fade
function RevealLine({
  children,
  delay,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden ${className ?? ""}`}>
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.85, delay, ease: EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const collage = [WORK[0], WORK[2], WORK[1]];

  return (
    <section id="top" className="relative overflow-hidden bg-navy text-offwhite">
      {/* Transmission texture */}
      <div className="tx-grid absolute inset-0" aria-hidden />
      <div className="signal-arcs absolute inset-0 [--arc-x:92%] [--arc-y:8%]" aria-hidden />
      <div
        className="absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-signal/15 blur-[140px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-32 md:px-10 lg:pb-28 lg:pt-36">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 flex items-center gap-4"
        >
          <span aria-hidden className="block h-[2px] w-12 bg-cyan shadow-glow-cyan" />
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.32em] text-cyan">
            {HERO.eyebrow}
          </span>
        </motion.div>

        {/* Billboard H1 — full container width, indented second line */}
        <h1 className="font-display text-[clamp(3.25rem,9.5vw,6rem)] leading-[0.88]">
          <RevealLine delay={0.2}>{HERO.h1Top}</RevealLine>
          <RevealLine delay={0.34} className="text-cyan lg:pl-[9vw] xl:pl-32">
            {HERO.h1Accent}
          </RevealLine>
        </h1>

        {/* Below the billboard: pitch left, collage overlapping up-right */}
        <div className="mt-12 grid gap-14 lg:mt-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <div className="lg:pt-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: EXPO }}
              className="max-w-xl text-lg leading-relaxed text-offwhite/75"
            >
              {HERO.sub}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.72, ease: EXPO }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href={HERO.ctaPrimary.href}
                className="group inline-flex items-center gap-3 bg-burn px-9 py-5 font-body text-lg font-bold text-void shadow-glow-burn transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                {HERO.ctaPrimary.label}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={HERO.ctaSecondary.href}
                className="inline-flex items-center gap-2 border border-offwhite/25 px-7 py-4 font-body text-base font-medium text-offwhite transition-colors hover:border-cyan hover:text-cyan"
              >
                {HERO.ctaSecondary.label}
              </a>
            </motion.div>

            {/* Trust strip — typographic credentials, no card chrome */}
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-12 flex flex-wrap gap-x-7 gap-y-3"
            >
              {HERO.trust.map((t) => {
                const Icon = TRUST_ICONS[t.icon as keyof typeof TRUST_ICONS];
                return (
                  <li key={t.label} className="flex items-center gap-2 text-sm text-offwhite/65">
                    <Icon className="h-4 w-4 shrink-0 text-cyan" aria-hidden />
                    {t.label}
                  </li>
                );
              })}
            </motion.ul>
          </div>

          {/* Proof collage — breaks the grid, overlaps the billboard's trailing whitespace */}
          <div
            className="relative mx-auto w-full max-w-[560px] lg:max-w-none"
            aria-label="Recent client builds"
          >
            <motion.div
              initial={{ opacity: 0, y: 70, rotate: 4 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              transition={{ duration: 0.8, delay: 0.55, ease: EXPO }}
              className="relative z-10 w-[78%]"
            >
              <BrowserFrame
                src={collage[0].image}
                alt={`${collage[0].name} — live build by Stack & Signal`}
                url={collage[0].url}
                label={collage[0].name}
                priority
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 80, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: 2.5 }}
              transition={{ duration: 0.8, delay: 0.7, ease: EXPO }}
              className="relative z-20 -mt-[24%] ml-auto w-[72%]"
            >
              <BrowserFrame
                src={collage[1].image}
                alt={`${collage[1].name} — live build by Stack & Signal`}
                url={collage[1].url}
                label={collage[1].name}
                priority
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 90, rotate: 3 }}
              animate={{ opacity: 1, y: 0, rotate: -1.5 }}
              transition={{ duration: 0.8, delay: 0.85, ease: EXPO }}
              className="relative z-30 -mt-[20%] w-[64%]"
            >
              <BrowserFrame
                src={collage[2].image}
                alt={`${collage[2].name} — live build by Stack & Signal`}
                url={collage[2].url}
                label={collage[2].name}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="mt-6 text-center font-mono text-xs uppercase tracking-[0.25em] text-offwhite/60"
            >
              Real client builds — all live.{" "}
              <a href="#work" className="text-cyan/80 underline-offset-4 hover:underline">
                Click through them ↓
              </a>
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
