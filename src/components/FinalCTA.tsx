"use client";

import { ScrollReveal } from "./ScrollReveal";
import { motion } from "framer-motion";
import { Apple } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-16 sm:py-20 lg:py-32 relative overflow-hidden">
      {/* Big gradient background */}
      <div className="absolute inset-0 bg-charcoal" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-coral/15 via-amber/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-coral/10 to-transparent rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <ScrollReveal>
          <motion.div
            initial={{ scale: 0.95 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-[family-name:var(--font-dm-serif)] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl tracking-tight text-white leading-tight">
              Stop guessing.
              <br />
              <span className="gradient-text">Start a conversation.</span>
            </h2>
            <p className="mt-6 text-base sm:text-lg lg:text-xl text-white/60 max-w-xl mx-auto leading-relaxed">
              Your body generates data every day. It&apos;s time someone actually
              listened to it.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center rounded-full gradient-warm px-8 py-3.5 sm:px-10 sm:py-4 text-base font-bold text-white shadow-[0_4px_30px_rgba(232,101,74,0.4)] hover:shadow-[0_6px_40px_rgba(232,101,74,0.5)] transition-shadow duration-300"
              >
                Start Chatting Free
              </motion.a>
            </div>

            {/* App Store badge */}
            <div className="mt-6 sm:mt-8 flex justify-center">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 text-white">
                <Apple size={22} />
                <div className="text-left leading-tight">
                  <p className="text-[10px] uppercase tracking-wider opacity-60">
                    Download on the
                  </p>
                  <p className="text-sm font-semibold">App Store</p>
                </div>
              </div>
            </div>

            <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-white/30">
              Free to start. No credit card required. Unsubscribe anytime.
            </p>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
