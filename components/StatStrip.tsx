"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/constants";

export default function StatStrip() {
  return (
    <section aria-label="Key facts" className="band-inset border-b border-navy/10 bg-offwhite">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden border-x border-navy/10 bg-navy/10 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex flex-col gap-1 bg-offwhite px-6 py-9 md:px-9"
          >
            <span className="flex items-baseline gap-2">
              <span className="font-display text-5xl leading-none text-navy md:text-6xl">
                {s.figure}
              </span>
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-signal">
                {s.unit}
              </span>
            </span>
            <span className="mt-1.5 text-sm leading-snug text-graphite">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
