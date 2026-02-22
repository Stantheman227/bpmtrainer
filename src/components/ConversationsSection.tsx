"use client";

import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Scale,
  Clock,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

interface Conversation {
  id: string;
  icon: React.ReactNode;
  label: string;
  preview: string;
  messages: { role: "user" | "coach"; content: string }[];
}

const conversations: Conversation[] = [
  {
    id: "injury",
    icon: <Activity size={18} />,
    label: "Injury Adaptation",
    preview: "Smart exercise substitution",
    messages: [
      {
        role: "user",
        content:
          "My knee has been bothering me since yesterday. Can you modify my leg day?",
      },
      {
        role: "coach",
        content:
          "Done. I've swapped barbell squats for belt squats (less knee shear), replaced lunges with hip thrusts, and added extra hamstring and glute work. I also added 10 min of knee-friendly mobility at the start. No plyometrics until your knee feels 100%.",
      },
    ],
  },
  {
    id: "weight",
    icon: <Scale size={18} />,
    label: "Plateau Breaker",
    preview: "Data-driven weight analysis",
    messages: [
      {
        role: "user",
        content:
          "I've been stuck at 78kg for 3 weeks. Why am I not losing weight?",
      },
      {
        role: "coach",
        content:
          "Looking at your data: your training volume is up 20% (great!), but your average calorie intake crept from 1,800 to 2,150 over the past 10 days — mainly from evening snacks. Your NEAT also dropped because you've been sleeping less. Fix: let's target 1,900 cal, prioritize 7+ hours of sleep, and add a 20-min walk on rest days.",
      },
    ],
  },
  {
    id: "quick",
    icon: <Clock size={18} />,
    label: "Quick Workout",
    preview: "Time-adapted sessions",
    messages: [
      {
        role: "user",
        content: "I have exactly 20 minutes before work. What can I do?",
      },
      {
        role: "coach",
        content:
          "Here's a 20-min express session based on what you haven't trained this week: 4 rounds of — 8 push-ups, 10 goblet squats, 30s plank, 12 dumbbell rows. Rest 45s between rounds. This hits the muscle groups you missed on Monday. Warm-up is built in with the first round at 60% effort.",
      },
    ],
  },
  {
    id: "progress",
    icon: <TrendingUp size={18} />,
    label: "Monthly Review",
    preview: "Comprehensive progress check",
    messages: [
      {
        role: "user",
        content: "How did I do this month?",
      },
      {
        role: "coach",
        content:
          "Great month! You trained 14 out of 16 planned sessions (87% compliance). Bench press 1RM estimate up from 72kg to 77kg. Average sleep improved from 6.1h to 6.8h — and your recovery scores followed. The one flag: your protein averaged 1.2g/kg, ideally we want 1.6g/kg. Next month, let's focus on that and start your new strength block.",
      },
    ],
  },
];

export function ConversationsSection() {
  const [active, setActive] = useState(conversations[0].id);
  const activeConvo = conversations.find((c) => c.id === active)!;

  return (
    <section
      id="conversations"
      className="py-16 sm:py-20 lg:py-32 relative bg-white"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ink/[0.06] to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 lg:mb-16">
            <span className="text-xs font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
              Real Conversations
            </span>
            <h2 className="font-[family-name:var(--font-dm-serif)] text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight text-ink">
              Not scripts.{" "}
              <span className="gradient-text italic">Dialogue.</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-ink-light leading-relaxed">
              Ask anything. Get answers built from your data, not a template.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="max-w-4xl mx-auto">
            {/* Tab buttons */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-8 justify-center">
              {conversations.map((convo) => (
                <button
                  key={convo.id}
                  onClick={() => setActive(convo.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-medium transition-all duration-300 ${
                    active === convo.id
                      ? "bg-coral text-white shadow-[0_2px_12px_rgba(232,101,74,0.25)]"
                      : "bg-cream-dark text-ink-light hover:bg-ink/[0.06]"
                  }`}
                >
                  {convo.icon}
                  <span className="hidden sm:inline">{convo.label}</span>
                </button>
              ))}
            </div>

            {/* Chat Display */}
            <div className="rounded-3xl border border-ink/[0.06] bg-cream/50 p-4 sm:p-6 lg:p-8 min-h-[240px] sm:min-h-[280px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {activeConvo.messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.2, duration: 0.4 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] lg:max-w-[75%] ${
                          msg.role === "user"
                            ? "bg-coral text-white rounded-2xl rounded-br-md"
                            : "bg-white text-ink rounded-2xl rounded-bl-md shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
                        } px-4 py-3 sm:px-5 sm:py-3.5`}
                      >
                        {msg.role === "coach" && (
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-5 h-5 rounded-full gradient-warm flex items-center justify-center">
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
                        )}
                        <p className="text-[13px] sm:text-[14px] lg:text-[15px] leading-relaxed">
                          {msg.content}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom hint */}
            <div className="hidden sm:flex items-center justify-center gap-3 mt-6 sm:mt-8">
              {[
                "Ask anything",
                "Get data-informed answers",
                "Instantly",
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  {i > 0 && <ChevronRight size={14} className="text-ink/15" />}
                  <span className="text-sm font-medium text-ink-muted">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
