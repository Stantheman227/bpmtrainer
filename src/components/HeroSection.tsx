"use client";

import { motion } from "framer-motion";
import { DownloadButton } from "./DownloadButton";
import { Activity, Brain, Heart } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background blobs */}
      <div className="absolute top-20 right-[10%] w-[400px] h-[400px] bg-orange/[0.06] rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-[10%] w-[350px] h-[350px] bg-orange-light/[0.04] rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Alpha Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-orange/8 border border-orange/15 px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-orange animate-pulse" />
              <span className="text-xs font-semibold text-orange tracking-wide uppercase">
                Alpha — Free Access
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-navy">
              Your AI Coach That
              <br />
              Knows{" "}
              <span className="gradient-text">Your Body.</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg sm:text-xl text-muted leading-relaxed max-w-xl mx-auto">
              Chat with a coach that reads your Apple Health data — sleep, workouts, heart rate — and builds plans that actually fit{" "}
              <span className="font-semibold text-navy">you.</span>
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4" id="download">
              <DownloadButton size="lg" />
              <span className="text-sm text-muted">macOS · Alpha Build</span>
            </div>
          </motion.div>

          {/* App Mockup Placeholder with floating data cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-16 mx-auto max-w-2xl"
          >
            {/* Main mockup placeholder */}
            <div className="relative rounded-3xl bg-off-white border border-navy/5 p-8 sm:p-12 aspect-[4/3] flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-orange/10 flex items-center justify-center mx-auto mb-4">
                  <Activity size={28} className="text-orange" />
                </div>
                <p className="text-muted text-sm font-medium">App Preview</p>
                <p className="text-muted/60 text-xs mt-1">Coming soon</p>
              </div>

              {/* Floating data cards */}
              <div className="absolute -top-4 -right-4 sm:-right-8 float-card" style={{ animationDelay: "0s" }}>
                <div className="bg-white rounded-2xl shadow-lg border border-navy/5 p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <Heart size={16} className="text-orange" />
                    <div>
                      <p className="text-[10px] text-muted">Heart Rate</p>
                      <p className="text-sm font-bold text-navy">72 bpm</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 sm:-left-8 float-card" style={{ animationDelay: "2.5s" }}>
                <div className="bg-white rounded-2xl shadow-lg border border-navy/5 p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <Brain size={16} className="text-orange" />
                    <div>
                      <p className="text-[10px] text-muted">AI Insight</p>
                      <p className="text-sm font-bold text-navy">Rest Day</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 -right-2 sm:-right-6 -translate-y-1/2 float-card" style={{ animationDelay: "5s" }}>
                <div className="bg-white rounded-2xl shadow-lg border border-navy/5 p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <Activity size={16} className="text-orange" />
                    <div>
                      <p className="text-[10px] text-muted">Sleep Score</p>
                      <p className="text-sm font-bold text-navy">87/100</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
