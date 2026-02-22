"use client";

import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How is this different from just using ChatGPT?",
    answer:
      "ChatGPT doesn't have persistent memory of your fitness journey, can't automatically read your Apple Health data, and won't proactively reach out when it notices patterns. BPMTrainer maintains continuous context — it remembers your Week 1 conversation when you're in Week 12. It automatically ingests your workouts, sleep, and nutrition data without manual exports. And it follows exercise science principles for progressive programming, not just one-off advice.",
  },
  {
    question: "Is the coaching advice safe?",
    answer:
      "Our coaching logic was developed in consultation with certified strength and conditioning specialists (CSCS) and sports medicine professionals. The system has built-in guardrails: it will never recommend training through sharp pain, will always suggest medical consultation for injury concerns, and adjusts intensity based on your recovery data. That said, it's not a replacement for medical advice — it will tell you that, too.",
  },
  {
    question: "What if I'm a complete beginner?",
    answer:
      "Perfect. Actually, beginners often benefit the most. Tell your coach \"I've never worked out before\" and it will build a gentle, progressive plan from scratch. No jargon, no assumptions. It explains every exercise, why you're doing it, and adjusts based on how you feel. Many users start with bodyweight-only routines and gradually progress.",
  },
  {
    question: "What happens to my health data?",
    answer:
      "Your health data is encrypted, stored in EU-based servers, and never shared with third parties. It is never used to train AI models. You can export or delete all your data with a single tap at any time. We make money from subscriptions, not from your data. Full transparency — our privacy policy is written in plain English, not legalese.",
  },
  {
    question: "Which Apple Health data do you use?",
    answer:
      "With your permission, we read: workout sessions (type, duration, heart rate), sleep analysis (duration, stages), nutrition data (calories, macros if logged), resting heart rate, HRV (heart rate variability), and active energy burned. You control exactly which data points to share, and can revoke access anytime.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. No contracts, no cancellation fees, no \"are you sure?\" guilt screens. Cancel in the app, in your Apple ID settings, or just ask your coach to cancel. Your data remains accessible for 30 days after cancellation, then it's deleted unless you ask us to keep it.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-32 relative bg-white">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ink/[0.06] to-transparent" />

      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <span className="text-xs font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
              FAQ
            </span>
            <h2 className="font-[family-name:var(--font-dm-serif)] text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight text-ink">
              Hard questions.{" "}
              <span className="gradient-text italic">Honest answers.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-2.5 sm:space-y-3">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <div className="rounded-2xl border border-ink/[0.06] overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 lg:p-6 text-left hover:bg-cream-dark/20 transition-colors duration-200"
                >
                  <span className="font-semibold text-ink text-[13px] sm:text-[15px] lg:text-base leading-snug">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown size={18} className="text-ink-muted" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-5 lg:px-6 pb-4 sm:pb-5 lg:pb-6">
                        <p className="text-ink-light text-[13px] sm:text-[14px] lg:text-[15px] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
