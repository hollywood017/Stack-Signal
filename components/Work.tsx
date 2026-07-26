"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import BrowserFrame from "./BrowserFrame";
import SectionHead from "./SectionHead";
import { WORK } from "@/lib/constants";
import { cn } from "@/lib/cn";

export default function Work() {
  return (
    <section id="work" className="relative scroll-mt-16 overflow-hidden bg-offwhite py-24 lg:py-32">
      <div className="signal-arcs absolute inset-0 [--arc-x:0%] [--arc-y:100%]" aria-hidden />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #0057FF 0%, transparent 65%)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full opacity-[0.05]"
        style={{ background: "radial-gradient(circle, #00C2FF 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="// The work"
            title="Don't take our word for it. Click the sites."
            sub="Every build below is live and earning for a real business right now. Open them on your phone — that's where your customers are."
          />
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {WORK.map((w, i) => (
            <motion.a
              key={w.slug}
              href={w.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "group block",
                w.featured && "md:col-span-2"
              )}
            >
              <BrowserFrame
                src={w.image}
                alt={`${w.name} website — built by Stack & Signal`}
                url={w.url}
                label={w.name}
                priority={w.featured}
                sizes={w.featured ? "(min-width: 768px) 80vw, 95vw" : "(min-width: 768px) 45vw, 95vw"}
                className={cn(
                  "shadow-card transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-lift",
                  w.featured && "md:[&>div:last-child]:aspect-[16/8]"
                )}
              />
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-signal">
                    {w.industry}
                  </p>
                  <h3 className="mt-1.5 font-body text-xl font-semibold tracking-tight text-navy">
                    {w.name}
                  </h3>
                  <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-graphite">
                    {w.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {w.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-navy/15 bg-navy/[0.04] px-2.5 py-0.5 font-mono text-[0.62rem] tracking-[0.06em] text-navy/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <span
                  aria-hidden
                  className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-navy/15 text-navy transition-all group-hover:border-signal group-hover:bg-signal group-hover:text-offwhite"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center text-base text-graphite"
        >
          Your business could be next on this wall.{" "}
          <a href="#contact" className="font-semibold text-signal underline-offset-4 hover:underline">
            Send a brief →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
