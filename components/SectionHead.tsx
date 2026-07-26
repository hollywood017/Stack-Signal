"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow: string;
  title: string;
  sub?: string;
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionHead({ eyebrow, title, sub, tone = "light", className }: Props) {
  const onDark = tone === "dark";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn("max-w-2xl", className)}
    >
      <p
        className={cn(
          "mb-4 font-mono text-[0.68rem] uppercase tracking-[0.3em]",
          onDark ? "text-cyan" : "text-signal"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-[0.95]",
          onDark ? "text-offwhite" : "text-navy"
        )}
      >
        {title}
      </h2>
      {sub && (
        <p className={cn("mt-5 text-lg leading-relaxed", onDark ? "text-offwhite/70" : "text-graphite")}>
          {sub}
        </p>
      )}
    </motion.div>
  );
}
