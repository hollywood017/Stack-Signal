"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import SectionHead from "./SectionHead";
import { COMPARE } from "@/lib/constants";

export default function Compare() {
  return (
    <section id="compare" className="band-deep relative scroll-mt-16 overflow-hidden bg-navy py-24 text-offwhite lg:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent"
        aria-hidden
      />
      <div className="tx-grid absolute inset-0" aria-hidden />
      <div
        className="absolute -right-40 top-0 h-[420px] w-[420px] rounded-full bg-cyan/10 blur-[130px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl px-5 md:px-10">
        <SectionHead eyebrow={COMPARE.eyebrow} title={COMPARE.title} sub={COMPARE.sub} tone="dark" />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 overflow-hidden rounded-md border border-offwhite/10 shadow-deep"
        >
          {/* Header row */}
          <div className="grid grid-cols-[1fr_1.2fr_1.2fr] gap-px bg-offwhite/10 max-md:grid-cols-[0.7fr_1fr_1fr]">
            <div className="bg-navy px-4 py-4 md:px-6" />
            <div className="bg-navy px-4 py-4 md:px-6">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-offwhite/50 md:text-[0.7rem]">
                {COMPARE.them}
              </span>
            </div>
            <div className="relative bg-void px-4 py-4 md:px-6">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-cyan md:text-[0.7rem]">
                {COMPARE.us}
              </span>
              <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-cyan shadow-glow-cyan" />
            </div>
          </div>

          {COMPARE.rows.map((r, i) => (
            <motion.div
              key={r.dim}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="grid grid-cols-[1fr_1.2fr_1.2fr] gap-px bg-offwhite/10 max-md:grid-cols-[0.7fr_1fr_1fr]"
            >
              <div className="flex items-start bg-navy px-3 py-5 md:px-6">
                <span className="font-body text-sm font-semibold leading-relaxed text-offwhite md:text-base md:leading-normal">
                  {r.dim}
                </span>
              </div>
              <div className="flex items-start gap-2 bg-navy px-3 py-5 md:gap-2.5 md:px-6">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-burn/80" aria-hidden />
                <span className="text-sm leading-relaxed text-offwhite/55">{r.them}</span>
              </div>
              <div className="flex items-start gap-2 bg-void px-3 py-5 md:gap-2.5 md:px-6">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden />
                <span className="text-sm font-medium leading-relaxed text-offwhite">{r.us}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
