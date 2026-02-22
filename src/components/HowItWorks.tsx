"use client";

import { ScrollReveal } from "./ScrollReveal";
import { motion } from "framer-motion";
import { Smartphone, MessageCircle, Zap } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <Smartphone size={24} />,
    title: "Connect Apple Health",
    description:
      "One tap. 30 seconds. Your workouts, sleep, nutrition, and heart rate data flow in automatically. No manual logging.",
    accent: "from-sage/20 to-sage/5",
    iconBg: "bg-sage/10 text-sage",
  },
  {
    number: "02",
    icon: <MessageCircle size={24} />,
    title: "Tell your coach your goals",
    description:
      "In your own words. \"I want to run a 5K without dying.\" \"Help me get stronger.\" \"I just want to feel less tired.\" No forms, no dropdowns.",
    accent: "from-coral/20 to-coral/5",
    iconBg: "bg-coral/10 text-coral",
  },
  {
    number: "03",
    icon: <Zap size={24} />,
    title: "Get coaching that adapts to your life",
    description:
      "Every recommendation is built from your real data. Bad sleep? Adjusted workout. Busy week? Shorter sessions. Ask anything, anytime.",
    accent: "from-amber/20 to-amber/5",
    iconBg: "bg-amber/10 text-amber",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-20 lg:py-32 relative bg-white"
    >
      {/* Subtle top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ink/[0.06] to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 lg:mb-20">
            <span className="text-xs font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
              How It Works
            </span>
            <h2 className="font-[family-name:var(--font-dm-serif)] text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight text-ink">
              From zero to coached
              <br />
              in under a minute.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-ink-light leading-relaxed">
              No onboarding forms. No 20-question quiz. Just connect and talk.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px bg-gradient-to-r from-sage/20 via-coral/20 to-amber/20" />

          {steps.map((step, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                {/* Step number */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl ${step.iconBg} flex items-center justify-center`}
                  >
                    {step.icon}
                  </div>
                  <span className="text-sm font-semibold text-ink/20 tracking-wide">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-dm-serif)] text-lg sm:text-xl lg:text-2xl text-ink mb-3">
                  {step.title}
                </h3>
                <p className="text-ink-light leading-relaxed text-[13px] sm:text-[15px]">
                  {step.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
