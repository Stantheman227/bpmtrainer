"use client";

import { ScrollReveal } from "./ScrollReveal";
import { Shield, Lock, Trash2, FileCheck } from "lucide-react";

const trustPoints = [
  {
    icon: <Lock size={22} />,
    title: "End-to-end encrypted",
    description:
      "Your health conversations are encrypted in transit and at rest. Nobody sees your data but you.",
    iconBg: "bg-sage/10 text-sage",
  },
  {
    icon: <Shield size={22} />,
    title: "Never sold, never shared",
    description:
      "Your health data is never sold to third parties. Period. We make money from subscriptions, not your data.",
    iconBg: "bg-coral/8 text-coral",
  },
  {
    icon: <Trash2 size={22} />,
    title: "One-tap deletion",
    description:
      "Want to leave? One tap deletes everything — conversations, health data, account. No hoops, no retention tricks.",
    iconBg: "bg-amber/10 text-amber",
  },
  {
    icon: <FileCheck size={22} />,
    title: "GDPR compliant",
    description:
      "Full compliance with GDPR and data protection standards. Your data is stored in EU-based servers.",
    iconBg: "bg-sage/10 text-sage",
  },
];

export function TrustSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-32 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          {/* Left — Copy */}
          <ScrollReveal>
            <div>
              <span className="text-xs font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
                Privacy & Trust
              </span>
              <h2 className="font-[family-name:var(--font-dm-serif)] text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] tracking-tight text-ink leading-tight">
                Your data stays yours.{" "}
                <span className="gradient-text italic">Period.</span>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-ink-light leading-relaxed max-w-lg">
                Health data is personal. We treat it that way. No fine print, no
                surprises, no &ldquo;we use your data to improve the
                experience&rdquo; doublespeak.
              </p>

              <div className="mt-6 sm:mt-8 inline-flex items-center gap-3 rounded-2xl bg-sage-light/60 border border-sage/15 px-4 py-2.5 sm:px-5 sm:py-3">
                <Shield size={18} className="text-sage" />
                <span className="text-[13px] sm:text-sm font-medium text-ink-light">
                  Your data is{" "}
                  <span className="font-bold text-ink">
                    never used to train AI models
                  </span>
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right — Trust Cards */}
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {trustPoints.map((point, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="rounded-2xl bg-white border border-ink/[0.06] p-5 sm:p-6 hover:border-ink/[0.1] transition-colors duration-300">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${point.iconBg}`}>
                    {point.icon}
                  </div>
                  <h3 className="font-semibold text-ink text-[15px] mb-1.5">
                    {point.title}
                  </h3>
                  <p className="text-[13px] sm:text-sm text-ink-muted leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
