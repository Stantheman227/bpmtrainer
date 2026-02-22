"use client";

import { ScrollReveal } from "./ScrollReveal";
import { X, Check, MessageSquare, BarChart3 } from "lucide-react";

export function ProblemSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-32 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <h2 className="font-[family-name:var(--font-dm-serif)] text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight text-ink">
              Other apps give you plans.
              <br />
              <span className="gradient-text">We give you a coach.</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-ink-light leading-relaxed">
              There is a difference between following a template and having a conversation
              about your goals, your body, and your life.
            </p>
          </div>
        </ScrollReveal>

        {/* Comparison */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
          {/* Generic Apps */}
          <ScrollReveal delay={0.1}>
            <div className="rounded-3xl border border-ink/[0.06] bg-white/60 p-5 sm:p-6 lg:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-ink/[0.02] to-transparent" />
              <div className="inline-flex items-center gap-2 rounded-full bg-ink/5 px-3 py-1 text-xs font-semibold text-ink-muted uppercase tracking-wider mb-4 sm:mb-6">
                <BarChart3 size={12} />
                Typical fitness apps
              </div>

              <ul className="space-y-3 sm:space-y-4">
                {[
                  "Same plan for everyone with similar \"goals\"",
                  "Can't ask why you're doing an exercise",
                  "Ignores your sleep and nutrition data",
                  "Adjusts based on buttons, not conversation",
                  "Feels like following a spreadsheet",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-ink/5 flex items-center justify-center">
                      <X size={11} className="text-ink-muted" />
                    </span>
                    <span className="text-ink-light text-[13px] sm:text-[15px] leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Fake generic app UI */}
              <div className="mt-5 sm:mt-8 rounded-2xl bg-cream-dark/60 p-3 sm:p-4">
                <div className="text-[10px] font-semibold text-ink-muted uppercase tracking-wider mb-2">Today&apos;s Workout</div>
                <div className="space-y-1.5">
                  {["Barbell Squat — 4×8", "Leg Press — 3×12", "Lunges — 3×10", "Leg Curl — 3×12"].map((ex, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg bg-white/60 px-3 py-2">
                      <span className="text-[11px] text-ink-muted">{ex}</span>
                      <div className="w-4 h-4 rounded border border-ink/10" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* BPMTrainer */}
          <ScrollReveal delay={0.2}>
            <div className="rounded-3xl border border-coral/15 bg-gradient-to-br from-white to-coral/[0.02] p-5 sm:p-6 lg:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-coral/[0.04] to-transparent" />
              <div className="inline-flex items-center gap-2 rounded-full bg-coral/8 border border-coral/10 px-3 py-1 text-xs font-semibold text-coral uppercase tracking-wider mb-4 sm:mb-6">
                <MessageSquare size={12} />
                BPMTrainer
              </div>

              <ul className="space-y-3 sm:space-y-4">
                {[
                  "Plans built from your actual workout & health data",
                  "Ask \"why\" anytime — get a real explanation",
                  "Connects your sleep, nutrition, and training",
                  "Adapts through natural conversation",
                  "Feels like texting a coach who knows you",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-coral/10 flex items-center justify-center">
                      <Check size={11} className="text-coral" />
                    </span>
                    <span className="text-ink text-[13px] sm:text-[15px] leading-relaxed font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Mini chat preview */}
              <div className="mt-5 sm:mt-8 rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-4 space-y-3">
                <div className="flex justify-end">
                  <div className="bg-coral text-white rounded-2xl rounded-br-sm px-3 py-2 text-[12px] max-w-[80%]">
                    Why did you change my workout?
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-cream rounded-2xl rounded-bl-sm px-3 py-2 text-[12px] text-ink max-w-[85%]">
                    Your HRV dropped 15% and you only slept 5h. I swapped heavy
                    deadlifts for a recovery-focused session. Want me to explain
                    the science?
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
