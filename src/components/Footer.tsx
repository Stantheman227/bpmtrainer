"use client";

export function Footer() {
  return (
    <footer className="bg-navy">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="white">
                <path d="M8 2C4.686 2 2 4.686 2 8s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6z" />
              </svg>
            </div>
            <span className="text-base font-bold text-white">
              BPMTrainer
            </span>
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-6">
            <a
              href="/impressum"
              className="text-sm text-white/50 hover:text-white/80 transition-colors"
            >
              Impressum
            </a>
            <a
              href="/datenschutz"
              className="text-sm text-white/50 hover:text-white/80 transition-colors"
            >
              Datenschutz
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} BPMTrainer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
