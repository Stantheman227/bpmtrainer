"use client";

import { ScrollReveal } from "./ScrollReveal";
import { motion } from "framer-motion";

const timeline = [
  {
    week: "Week 1",
    badge: "Getting to know you",
    message:
      "Here's a beginner-friendly full-body workout based on your goals and available equipment. Let me know how it feels!",
    color: "bg-sage/10 border-sage/20 text-sage",
    dotColor: "bg-sage",
  },
  {
    week: "Week 4",
    badge: "Learning your patterns",
    message:
      "Based on your progress, let's increase squat volume — you've been hitting every set. Your sleep has been consistently 7+ hours, so your recovery can handle it.",
    color: "bg-coral/10 border-coral/15 text-coral",
    dotColor: "bg-coral",
  },
  {
    week: "Week 12",
    badge: "Knows you deeply",
    message:
      "I noticed your squat sets decline when sleep drops below 6 hours — it happened 3 times now. Last time we deloaded for a week and you came back hitting PRs. Same approach this time?",
    color: "bg-amber/10 border-amber/15 text-amber",
    dotColor: "bg-amber",
  },
];

export function SmarterOverTime() {
  return (
    <section className="py-16 sm:py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream-dark/30 to-cream" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 lg:mb-20">
            <span className="text-xs font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
              Longitudinal Intelligence
            </span>
            <h2 className="font-[family-name:var(--font-dm-serif)] text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight text-ink">
              The longer you use it,
              <br />
              the{" "}
              <span className="gradient-text italic">smarter it gets.</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-ink-light leading-relaxed">
              Day 1 advice is good. Day 47 advice is extraordinary. Here&apos;s how
              your coaching evolves.
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-5 sm:left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sage/30 via-coral/30 to-amber/30 md:-translate-x-px" />

          {timeline.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <div
                className={`relative flex gap-4 sm:gap-6 md:gap-12 mb-8 sm:mb-12 last:mb-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot on line */}
                <div className="absolute left-5 sm:left-6 md:left-1/2 top-0 md:-translate-x-1/2 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.15, type: "spring" }}
                    className={`w-3 h-3 rounded-full ${item.dotColor} ring-4 ring-cream`}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 pl-12 sm:pl-14 md:pl-0">
                  <div
                    className={`${i % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-[family-name:var(--font-dm-serif)] text-base sm:text-lg text-ink">
                        {item.week}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold ${item.color}`}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white border border-ink/[0.06] p-4 sm:p-5 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full gradient-warm flex items-center justify-center">
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 16 16"
                            fill="white"
                          >
                            <path d="M8 2C4.686 2 2 4.686 2 8s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6z" />
                          </svg>
                        </div>
                        <span className="text-xs font-semibold text-ink-muted">
                          Coach
                        </span>
                      </div>
                      <p className="text-[13px] sm:text-[14px] text-ink-light leading-relaxed">
                        {item.message}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
