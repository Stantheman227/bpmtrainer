"use client";

import { motion } from "framer-motion";
import { Moon, Heart, Dumbbell, ChevronRight } from "lucide-react";

interface ChatMessage {
  role: "user" | "coach";
  content: string;
  dataChips?: { icon: React.ReactNode; label: string; value: string }[];
}

const heroConversation: ChatMessage[] = [
  {
    role: "user",
    content:
      "I slept terribly last night but I still want to train. What should I do?",
  },
  {
    role: "coach",
    content:
      "I see you only got 4.5h of sleep and your resting HR is elevated at 72bpm (usually 58). Let's skip heavy squats today — I've created a moderate upper body session with extra mobility work. Your body will thank you tomorrow.",
    dataChips: [
      {
        icon: <Moon size={12} />,
        label: "Sleep",
        value: "4.5h",
      },
      {
        icon: <Heart size={12} />,
        label: "Rest HR",
        value: "72bpm ↑",
      },
      {
        icon: <Dumbbell size={12} />,
        label: "Adjusted",
        value: "Upper Body",
      },
    ],
  },
];

export function ChatMockup({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* Phone frame */}
      <div className="relative mx-auto w-[260px] sm:w-[300px] md:w-[320px]">
        {/* Phone outer shell */}
        <div className="rounded-[2.4rem] sm:rounded-[2.8rem] bg-charcoal p-[10px] shadow-[0_20px_60px_rgba(26,22,19,0.25),0_0_0_1px_rgba(26,22,19,0.08)]">
          {/* Notch / Dynamic Island */}
          <div className="absolute top-[14px] left-1/2 -translate-x-1/2 w-16 sm:w-20 h-[22px] bg-charcoal rounded-full z-20" />
          {/* Phone screen */}
          <div className="rounded-[1.8rem] sm:rounded-[2.2rem] bg-cream overflow-hidden relative">
            {/* Status bar */}
            <div className="flex items-center justify-between px-6 pt-7 sm:px-7 sm:pt-8 pb-2">
              <span className="text-[11px] font-semibold text-ink">9:41</span>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-2.5 rounded-sm border border-ink/30 relative">
                  <div className="absolute inset-[1.5px] right-[3px] bg-ink/60 rounded-[1px]" />
                </div>
              </div>
            </div>

            {/* Chat header */}
            <div className="flex items-center gap-3 px-4 py-2 sm:px-5 sm:py-3 border-b border-ink/5">
              <div className="w-9 h-9 rounded-full gradient-warm flex items-center justify-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="white"
                >
                  <path d="M8 2C4.686 2 2 4.686 2 8s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6zm0 9.5a1 1 0 110-2 1 1 0 010 2zM9 7.5a1 1 0 01-2 0V5a1 1 0 112 0v2.5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink leading-tight">
                  Your Coach
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-sage" />
                  <span className="text-[11px] text-ink-muted">
                    Analyzing your data...
                  </span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="px-3 py-3 sm:px-4 sm:py-4 space-y-3 min-h-[280px] sm:min-h-[320px] md:min-h-[360px]">
              {heroConversation.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.8 + idx * 0.6,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] ${
                      msg.role === "user"
                        ? "bg-coral text-white rounded-2xl rounded-br-md px-4 py-2.5"
                        : "bg-white text-ink rounded-2xl rounded-bl-md px-4 py-2.5 shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
                    }`}
                  >
                    <p className="text-[12px] sm:text-[13px] leading-relaxed">{msg.content}</p>
                    {msg.dataChips && (
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {msg.dataChips.map((chip, chipIdx) => (
                          <motion.span
                            key={chipIdx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              delay: 2 + chipIdx * 0.15,
                              duration: 0.3,
                            }}
                            className="inline-flex items-center gap-1 bg-cream-dark/80 text-ink-light rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-medium"
                          >
                            <span className="text-coral">{chip.icon}</span>
                            {chip.label}: {chip.value}
                          </motion.span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* View workout button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.6, duration: 0.4 }}
                className="flex justify-start"
              >
                <button className="inline-flex items-center gap-1.5 bg-coral/10 text-coral rounded-full px-4 py-2 text-[11px] sm:text-[12px] font-semibold hover:bg-coral/15 transition-colors">
                  View adjusted workout
                  <ChevronRight size={13} />
                </button>
              </motion.div>
            </div>

            {/* Input bar */}
            <div className="px-3 pb-5 pt-2 sm:px-4 sm:pb-6">
              <div className="flex items-center gap-2 bg-cream-dark rounded-full px-4 py-2.5">
                <span className="text-[13px] text-ink-muted flex-1">
                  Ask your coach anything...
                </span>
                <div className="w-7 h-7 rounded-full gradient-warm flex items-center justify-center">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="white"
                  >
                    <path d="M10.5 6L1.5 1.5v3.75L6 6l-4.5.75v3.75L10.5 6z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ambient glow behind phone */}
        <div className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-b from-coral/10 via-amber/5 to-transparent blur-3xl" />
      </div>
    </div>
  );
}
