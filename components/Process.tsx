"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import { PROCESS, FOUNDER_NOTE } from "@/lib/constants";

export default function Process() {
  return (
    <section id="process" className="relative scroll-mt-16 overflow-hidden bg-offwhite py-24 lg:py-32">
      <div className="signal-arcs absolute inset-0 [--arc-x:100%] [--arc-y:0%]" aria-hidden />
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #0057FF 0%, transparent 65%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead eyebrow={PROCESS.eyebrow} title={PROCESS.title} sub={PROCESS.sub} />

        <div className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {/* Connecting line */}
          <span
            aria-hidden
            className="absolute left-7 right-0 top-7 hidden h-px bg-gradient-to-r from-signal/50 via-cyan/40 to-transparent md:block"
          />

          {PROCESS.steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative z-10 flex items-center gap-3">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-signal/30 bg-offwhite font-mono text-sm font-bold text-signal shadow-card">
                  {s.num}
                </span>
                <span className="bg-offwhite py-0.5 pr-2 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-navy/50">
                  {s.phase}
                </span>
              </div>
              <h3 className="mt-6 font-display text-3xl text-navy">{s.title}</h3>
              <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-graphite">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Founder note — names the builder, doubles as a citable passage */}
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16 border-l-0 border-t border-navy/10 pt-10 md:mt-20"
        >
          <span
            aria-hidden
            className="absolute left-0 top-0 h-[2px] w-12 -translate-y-px bg-cyan shadow-glow-cyan"
          />
          <blockquote className="max-w-3xl text-pretty text-lg leading-relaxed text-navy md:text-xl">
            <span className="font-semibold">{FOUNDER_NOTE.lead}</span>{" "}
            {FOUNDER_NOTE.body}
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-3">
            <span className="font-display text-xl text-navy">{FOUNDER_NOTE.name}</span>
            <span aria-hidden className="h-4 w-px bg-navy/20" />
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-signal">
              {FOUNDER_NOTE.role} · Stack &amp; Signal
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
