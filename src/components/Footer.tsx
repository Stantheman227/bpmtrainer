"use client";

import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg gradient-warm">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="white"
                >
                  <path d="M8 2C4.686 2 2 4.686 2 8s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6z" />
                </svg>
              </div>
              <span className="font-[family-name:var(--font-dm-serif)] text-base text-white">
                BPMTrainer
              </span>
            </div>
            <p className="text-[13px] sm:text-sm text-white/40 leading-relaxed max-w-xs">
              The first fitness coach that actually listens to your data.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3 sm:mb-4">
              Product
            </h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {["Features", "Pricing", "FAQ", "Download"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-[13px] sm:text-sm text-white/40 hover:text-white/70 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3 sm:mb-4">
              Company
            </h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {["About", "Blog", "Careers", "Press"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[13px] sm:text-sm text-white/40 hover:text-white/70 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3 sm:mb-4">
              Legal
            </h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {["Privacy Policy", "Terms of Service", "Data Policy", "Imprint"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[13px] sm:text-sm text-white/40 hover:text-white/70 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 sm:mt-12 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] sm:text-xs text-white/30">
            &copy; {new Date().getFullYear()} BPMTrainer. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-[10px] sm:text-xs text-white/30">
            Made with <Heart size={11} className="text-coral" /> for people who
            move
          </p>
        </div>
      </div>
    </footer>
  );
}
