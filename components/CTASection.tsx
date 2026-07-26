"use client";

import { motion } from "framer-motion";
import { Clock, UserCheck, ShieldCheck } from "lucide-react";
import ContactForm from "./ContactForm";
import { CONTACT } from "@/lib/constants";

const META_ICONS = { Clock, UserCheck, ShieldCheck } as const;

export default function CTASection() {
  return (
    <section id="contact" className="band-deep relative scroll-mt-16 overflow-hidden bg-navy py-24 text-offwhite lg:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent"
        aria-hidden
      />
      <div className="tx-grid absolute inset-0" aria-hidden />
      <div
        className="absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-signal/15 blur-[130px]"
        aria-hidden
      />
      <div
        className="signal-arcs absolute inset-0 [--arc-x:100%] [--arc-y:100%]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
        {/* Left — pitch */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.3em] text-cyan">
            {CONTACT.eyebrow}
          </p>
          <h2 className="font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-[0.95]">
            {CONTACT.titleTop}
            <span className="block text-cyan">{CONTACT.titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-offwhite/70">{CONTACT.sub}</p>

          <ul className="mt-10 flex flex-col gap-6">
            {CONTACT.meta.map((m) => {
              const Icon = META_ICONS[m.icon as keyof typeof META_ICONS];
              return (
                <li key={m.title} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-cyan/30 text-cyan">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <p className="font-body text-base font-semibold text-offwhite">{m.title}</p>
                    <p className="mt-0.5 text-sm text-offwhite/60">{m.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </motion.div>

        {/* Right — the form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-md border border-offwhite/10 bg-navy/60 p-7 shadow-deep backdrop-blur-sm md:p-9"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
