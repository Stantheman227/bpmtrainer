"use client";

import { ScrollReveal } from "./ScrollReveal";
import { motion } from "framer-motion";
import { Moon, Dumbbell, Apple, ArrowRight, Brain } from "lucide-react";

const dataStreams = [
  {
    icon: <Dumbbell size={20} />,
    label: "Workouts",
    detail: "3x this week, volume ↑12%",
    color: "bg-coral/10 text-coral border-coral/15",
  },
  {
    icon: <Moon size={20} />,
    label: "Sleep",
    detail: "Avg 6.2h, deep sleep ↓",
    color: "bg-indigo-500/10 text-indigo-600 border-indigo-500/15",
  },
  {
    icon: <Apple size={20} />,
    label: "Nutrition",
    detail: "1,800 cal avg, protein low",
    color: "bg-sage/10 text-sage border-sage/20",
  },
];

export function FullPicture() {
  return (
    <section id="features" className="py-16 sm:py-20 lg:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-b from-coral/[0.03] via-amber/[0.02] to-transparent rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 lg:mb-20">
            <span className="text-xs font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
              The Full Picture
            </span>
            <h2 className="font-[family-name:var(--font-dm-serif)] text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight text-ink">
              Your workouts. Your sleep.
              <br />
              Your nutrition.{" "}
              <span className="gradient-text italic">Connected.</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-ink-light leading-relaxed">
              For the first time, one coach sees everything — and explains what
              it means for you.
            </p>
          </div>
        </ScrollReveal>

        {/* Data Flow Visual */}
        <div className="max-w-4xl mx-auto">
          {/* Three data cards flowing into center */}
          <div className="grid md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 mb-5 sm:mb-8">
            {dataStreams.map((stream, i) => (
              <ScrollReveal key={i} delay={i * 0.12}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`rounded-2xl border ${stream.color} bg-white p-4 sm:p-5 lg:p-6`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl ${stream.color} flex items-center justify-center`}
                    >
                      {stream.icon}
                    </div>
                    <span className="font-semibold text-ink">
                      {stream.label}
                    </span>
                  </div>
                  <p className="text-sm text-ink-light">{stream.detail}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          {/* Arrow / Flow indicator */}
          <ScrollReveal delay={0.3}>
            <div className="flex justify-center mb-5 sm:mb-8">
              <div className="flex items-center gap-3 text-ink-muted">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-ink/10" />
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowRight
                    size={16}
                    className="rotate-90 text-coral/50"
                  />
                </motion.div>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-ink/10" />
              </div>
            </div>
          </ScrollReveal>

          {/* AI Insight Output */}
          <ScrollReveal delay={0.4}>
            <div className="rounded-3xl bg-charcoal text-white p-5 sm:p-6 lg:p-10 relative overflow-hidden">
              {/* Gradient accents */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-coral/10 to-transparent rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-amber/10 to-transparent rounded-full blur-2xl" />

              <div className="relative">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl gradient-warm flex items-center justify-center">
                    <Brain size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">
                      Coach Insight
                    </p>
                    <p className="text-white/50 text-xs">
                      Generated from your data
                    </p>
                  </div>
                </div>

                <blockquote className="font-[family-name:var(--font-dm-serif)] text-base sm:text-lg lg:text-2xl leading-relaxed text-white/90">
                  &ldquo;Your recovery has been declining because your sleep
                  quality dropped after you started eating dinner later. Your HRV
                  confirms this — down 18% over two weeks. Let&apos;s move dinner
                  to before 7pm and reduce training volume by 20% this
                  week.&rdquo;
                </blockquote>

                <div className="flex flex-wrap gap-2 mt-4 sm:mt-6">
                  {["Sleep Pattern", "HRV Trend", "Nutrition Timing", "Volume Adjustment"].map(
                    (tag, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
