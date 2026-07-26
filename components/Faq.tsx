"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import SectionHead from "./SectionHead";
import { FAQ } from "@/lib/constants";
import { cn } from "@/lib/cn";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-16 overflow-hidden border-t border-navy/10 bg-offwhite py-24 lg:py-32">
      <div className="signal-arcs absolute inset-0 [--arc-x:0%] [--arc-y:0%]" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHead
            eyebrow={FAQ.eyebrow}
            title={FAQ.title}
            sub="The objections every owner has — answered straight, the way we'd answer them on a call."
          />
          <a
            href="#contact"
            className="mt-8 hidden items-center gap-2 font-body text-sm font-semibold text-signal underline-offset-4 hover:underline lg:inline-flex"
          >
            Something else? Ask it in your brief →
          </a>
        </div>

        <div className="flex flex-col divide-y divide-navy/10 border-y border-navy/10">
          {FAQ.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-body text-base font-semibold text-navy transition-colors group-hover:text-signal md:text-lg">
                    {item.q}
                  </span>
                  <Plus
                    aria-hidden
                    className={cn(
                      "h-5 w-5 shrink-0 text-signal transition-transform duration-300",
                      isOpen && "rotate-45"
                    )}
                  />
                </button>
                {/* Answer is ALWAYS in the DOM (crawler + AI visible);
                    collapsed visually via grid-rows so the accordion still animates.
                    motion-reduce users get an instant toggle. */}
                <div
                  id={`faq-answer-${i}`}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p
                      className={cn(
                        "max-w-2xl pb-6 text-[0.95rem] leading-relaxed text-graphite transition-opacity duration-300 motion-reduce:transition-none",
                        isOpen ? "opacity-100" : "opacity-0"
                      )}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
