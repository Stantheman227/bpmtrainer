"use client";

import { motion } from "framer-motion";
import { ChatMockup } from "./ChatMockup";
import { Apple } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20 lg:pt-0">
      {/* Subtle background gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-coral/[0.04] via-amber/[0.02] to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-sage/[0.04] to-transparent rounded-full blur-3xl" />

      {/* Decorative grid dots */}
      <div className="absolute inset-0 opacity-[0.025]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--color-ink) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left — Copy */}
          <div className="max-w-xl lg:max-w-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 rounded-full bg-coral/8 border border-coral/10 px-3 py-1 sm:px-4 sm:py-1.5 mb-4 sm:mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-coral animate-pulse" />
                <span className="text-[10px] sm:text-xs font-semibold text-coral tracking-wide uppercase">
                  iOS App — Coming Soon
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-[family-name:var(--font-dm-serif)] text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl leading-[1.1] tracking-tight text-ink">
                The first fitness coach that actually{" "}
                <span className="gradient-text italic">listens.</span>
              </h1>

              {/* Subheadline */}
              <p className="mt-6 text-base sm:text-lg md:text-xl text-ink-light leading-relaxed max-w-lg">
                Chat with a coach that knows your sleep, your workouts, your
                nutrition — and connects the dots. No generic plans. Coaching
                adapted to{" "}
                <span className="font-semibold text-ink">your data.</span>
              </p>

              {/* CTA Group */}
              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <motion.a
                  href="#pricing"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center rounded-full gradient-warm px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-white shadow-[0_4px_20px_rgba(232,101,74,0.3)] hover:shadow-[0_6px_30px_rgba(232,101,74,0.4)] transition-shadow duration-300"
                >
                  Start Chatting Free
                </motion.a>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 text-ink-light hover:text-ink transition-colors text-sm font-medium"
                >
                  <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-ink/10 flex items-center justify-center hover:bg-ink/[0.03] transition-colors">
                    <svg
                      width="12"
                      height="14"
                      viewBox="0 0 12 14"
                      fill="currentColor"
                    >
                      <path d="M1 1.5v11l10-5.5L1 1.5z" />
                    </svg>
                  </span>
                  See how it works
                </a>
              </div>

              {/* App Store badge area */}
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-ink text-white">
                  <Apple size={20} />
                  <div className="leading-tight">
                    <p className="text-[8px] sm:text-[9px] uppercase tracking-wider opacity-70">
                      Download on the
                    </p>
                    <p className="text-xs sm:text-sm font-semibold -mt-0.5">App Store</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-ink-muted">
                  <div className="flex -space-x-1.5">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-3.5 h-3.5 text-amber"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[10px] sm:text-xs font-medium">
                    4.9 rating
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — Chat Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotateY: -5 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:justify-center"
          >
            <ChatMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
