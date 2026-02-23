"use client";

import { ScrollReveal } from "./ScrollReveal";
import { DownloadButton } from "./DownloadButton";
import { Gift, Rocket, MessageCircle, Tag } from "lucide-react";

const perks = [
  {
    icon: Gift,
    title: "Free Access",
    description: "Use BPMTrainer completely free during the Alpha phase.",
  },
  {
    icon: Rocket,
    title: "All Features Unlocked",
    description: "No limitations. You get the full experience from day one.",
  },
  {
    icon: MessageCircle,
    title: "Direct Line to the Team",
    description: "Share feedback, request features — we're listening.",
  },
  {
    icon: Tag,
    title: "Early Supporter Pricing",
    description: "Lock in exclusive pricing when we launch publicly.",
  },
];

export function AlphaProgram() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Messaging */}
          <ScrollReveal>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-orange/8 border border-orange/15 px-4 py-1.5 mb-6">
                <span className="text-xs font-semibold text-orange tracking-wide uppercase">
                  Alpha Program
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight leading-tight">
                You&apos;re one of the first.
              </h2>
              <p className="mt-4 text-lg text-muted leading-relaxed max-w-md">
                We&apos;re building BPMTrainer with real users from the start. Join the Alpha, shape the product, and get rewarded for being early.
              </p>
              <div className="mt-8">
                <DownloadButton size="md" />
              </div>
            </div>
          </ScrollReveal>

          {/* Right — Perks */}
          <div className="grid sm:grid-cols-2 gap-4">
            {perks.map((perk, i) => (
              <ScrollReveal key={perk.title} delay={i * 0.1} direction="right">
                <div className="bg-off-white rounded-2xl p-5 sm:p-6 h-full">
                  <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center mb-4">
                    <perk.icon size={18} className="text-orange" />
                  </div>
                  <h3 className="text-base font-semibold text-navy mb-1.5">
                    {perk.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {perk.description}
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
