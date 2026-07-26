"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import SectionHead from "./SectionHead";
import { PRICING } from "@/lib/constants";
import { cn } from "@/lib/cn";

export default function Pricing() {
  return (
    <section id="pricing" className="relative scroll-mt-16 overflow-hidden border-t border-navy/10 bg-white py-24 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead eyebrow={PRICING.eyebrow} title={PRICING.title} sub={PRICING.sub} className="mx-auto text-center [&>*]:mx-auto" />

        <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:gap-6">
          {PRICING.tiers.map((t, i) => (
            <motion.div
              key={t.tier}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "relative flex flex-col rounded-md border bg-white p-8",
                t.featured
                  ? "border-signal shadow-lift lg:-translate-y-3"
                  : "border-navy/10 shadow-card"
              )}
            >
              {t.featured && "badge" in t && (
                <span className="absolute -top-3.5 left-8 bg-burn px-3 py-1 font-mono text-[0.62rem] font-bold uppercase tracking-[0.18em] text-void shadow-glow-burn">
                  {t.badge}
                </span>
              )}
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-signal">
                {t.tier}
              </span>
              <h3 className="mt-2 font-display text-3xl text-navy">{t.name}</h3>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono text-[2.6rem] font-bold leading-none tracking-tight text-navy">{t.price}</span>
              </div>
              <span className="mt-1 font-mono text-xs text-graphite">{t.note}</span>

              <span aria-hidden className="my-6 block h-px bg-navy/10" />

              <ul className="mb-8 flex flex-col gap-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn(
                  "group mt-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 font-body text-sm font-semibold transition-all",
                  t.featured
                    ? "bg-burn font-bold text-void shadow-glow-burn hover:-translate-y-0.5 hover:brightness-110"
                    : "border border-navy/20 text-navy hover:border-signal hover:text-signal"
                )}
              >
                Get a fixed quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center font-mono text-xs tracking-wide text-graphite">
          {PRICING.footnote}
        </p>
      </div>
    </section>
  );
}
