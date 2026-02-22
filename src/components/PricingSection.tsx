"use client";

import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { motion } from "framer-motion";
import { Check, Minus, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try the coach, no commitment.",
    features: [
      { text: "5 coach conversations per week", included: true },
      { text: "Basic workout tracking", included: true },
      { text: "Apple Health sync", included: true },
      { text: "Full data analysis", included: false },
      { text: "Unlimited conversations", included: false },
      { text: "Progress reports", included: false },
    ],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Premium",
    price: "$14.99",
    priceAnnual: "$9.99",
    period: "/month",
    description: "Your full-time AI coach, always available.",
    features: [
      { text: "Unlimited conversations", included: true },
      { text: "Full Apple Health analysis", included: true },
      { text: "Workout + nutrition + sleep insights", included: true },
      { text: "Weekly progress reports", included: true },
      { text: "Personalized meal suggestions", included: true },
      { text: "Priority response speed", included: true },
    ],
    cta: "Start 14-Day Free Trial",
    popular: true,
  },
];

export function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-16 sm:py-20 lg:py-32 relative bg-white">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ink/[0.06] to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
              Simple Pricing
            </span>
            <h2 className="font-[family-name:var(--font-dm-serif)] text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight text-ink">
              Less than a coffee a week.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-ink-light leading-relaxed">
              Coach-quality intelligence without the coach-level price tag.
            </p>

            {/* Annual/Monthly toggle */}
            <div className="flex items-center justify-center gap-3 mt-6 sm:mt-8">
              <span
                className={`text-sm font-medium ${!annual ? "text-ink" : "text-ink-muted"}`}
              >
                Monthly
              </span>
              <button
                onClick={() => setAnnual(!annual)}
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                  annual ? "bg-coral" : "bg-ink/15"
                }`}
              >
                <div
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                    annual ? "translate-x-6" : "translate-x-0.5"
                  }`}
                />
              </button>
              <span
                className={`text-sm font-medium ${annual ? "text-ink" : "text-ink-muted"}`}
              >
                Annual
              </span>
              {annual && (
                <motion.span
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xs font-semibold text-coral bg-coral/10 px-2 py-0.5 rounded-full"
                >
                  Save 33%
                </motion.span>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className={`relative rounded-3xl p-5 sm:p-6 lg:p-10 ${
                  plan.popular
                    ? "bg-charcoal text-white"
                    : "bg-cream-dark/40 border border-ink/[0.06]"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 gradient-warm rounded-full px-4 py-1 text-xs font-bold text-white shadow-[0_2px_12px_rgba(232,101,74,0.3)]">
                      <Sparkles size={12} />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-4 sm:mb-6">
                  <h3
                    className={`text-lg font-semibold mb-1 ${plan.popular ? "text-white" : "text-ink"}`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm ${plan.popular ? "text-white/60" : "text-ink-muted"}`}
                  >
                    {plan.description}
                  </p>
                </div>

                <div className="mb-4 sm:mb-6">
                  <span
                    className={`font-[family-name:var(--font-dm-serif)] text-3xl sm:text-4xl ${plan.popular ? "text-white" : "text-ink"}`}
                  >
                    {plan.popular && annual
                      ? plan.priceAnnual
                      : plan.price}
                  </span>
                  <span
                    className={`text-sm ${plan.popular ? "text-white/50" : "text-ink-muted"}`}
                  >
                    {plan.period}
                  </span>
                  {plan.popular && annual && (
                    <p className="text-xs text-white/40 mt-1">
                      $119.99 billed annually
                    </p>
                  )}
                </div>

                <ul className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
                  {plan.features.map((feature, fi) => (
                    <li key={fi} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check
                          size={16}
                          className={
                            plan.popular ? "text-coral-light" : "text-coral"
                          }
                        />
                      ) : (
                        <Minus
                          size={16}
                          className={
                            plan.popular ? "text-white/20" : "text-ink/15"
                          }
                        />
                      )}
                      <span
                        className={`text-[13px] sm:text-sm ${
                          feature.included
                            ? plan.popular
                              ? "text-white/80"
                              : "text-ink-light"
                            : plan.popular
                              ? "text-white/30"
                              : "text-ink/30"
                        }`}
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 sm:py-3.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                    plan.popular
                      ? "gradient-warm text-white shadow-[0_2px_12px_rgba(232,101,74,0.3)] hover:shadow-[0_4px_20px_rgba(232,101,74,0.4)]"
                      : "bg-ink text-white hover:bg-ink-light"
                  }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Cost comparison */}
        <ScrollReveal delay={0.3}>
          <div className="max-w-2xl mx-auto mt-8 sm:mt-12 rounded-2xl bg-cream-dark/40 border border-ink/[0.04] p-4 sm:p-6 lg:p-8">
            <p className="text-center text-sm font-semibold text-ink-muted uppercase tracking-wider mb-5">
              Put it in perspective
            </p>
            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
              {[
                { label: "Personal Trainer", price: "$400", sub: "/month" },
                { label: "Human Coach App", price: "$149", sub: "/month" },
                {
                  label: "BPMTrainer",
                  price: annual ? "$9.99" : "$14.99",
                  sub: "/month",
                  highlight: true,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`rounded-xl p-2 sm:p-4 ${item.highlight ? "bg-coral/8 border border-coral/15" : ""}`}
                >
                  <p className="text-[10px] sm:text-xs text-ink-muted mb-1">{item.label}</p>
                  <p
                    className={`font-[family-name:var(--font-dm-serif)] text-xl sm:text-2xl lg:text-3xl ${item.highlight ? "text-coral" : "text-ink/30 line-through"}`}
                  >
                    {item.price}
                  </p>
                  <p className="text-[10px] sm:text-xs text-ink-muted">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
