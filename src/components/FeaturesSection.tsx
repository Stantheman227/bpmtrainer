"use client";

import { ScrollReveal } from "./ScrollReveal";
import { MessageSquare, Heart, Sparkles, Target } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Chat-Based Coaching",
    description:
      "Talk to your coach like a friend. Ask questions, get advice, and adjust your plan — all through natural conversation.",
  },
  {
    icon: Heart,
    title: "Apple Health Integration",
    description:
      "BPMTrainer reads your sleep, workouts, heart rate, and more. No manual logging — your data flows automatically.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Insights",
    description:
      "Your coach connects the dots between sleep, stress, and performance. It sees patterns you'd never spot on your own.",
  },
  {
    icon: Target,
    title: "Personalized Plans",
    description:
      "No cookie-cutter programs. Every suggestion is based on YOUR data, YOUR goals, and how your body is responding right now.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-off-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Built Different
            </h2>
            <p className="mt-4 text-lg text-muted">
              Not another workout tracker. A coach that understands your body.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.1}>
              <div className="group relative bg-white rounded-2xl border border-navy/5 p-6 sm:p-8 hover:shadow-lg hover:border-orange/20 transition-all duration-300 h-full">
                <div className="w-12 h-12 rounded-xl bg-orange/8 flex items-center justify-center mb-5 group-hover:bg-orange/15 transition-colors duration-300">
                  <feature.icon size={22} className="text-orange" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted text-[15px] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
