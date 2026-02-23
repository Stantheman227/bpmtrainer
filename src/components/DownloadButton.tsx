"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

interface DownloadButtonProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "px-5 py-2.5 text-sm gap-2",
  md: "px-7 py-3.5 text-base gap-2.5",
  lg: "px-9 py-4.5 text-lg gap-3",
};

const iconSizes = {
  sm: 16,
  md: 18,
  lg: 20,
};

export function DownloadButton({ size = "md", className = "" }: DownloadButtonProps) {
  return (
    <motion.a
      href="/BPMTrainer.dmg"
      download
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center rounded-full bg-orange font-semibold text-white shadow-[0_4px_20px_rgba(255,107,53,0.3)] hover:shadow-[0_6px_30px_rgba(255,107,53,0.5)] hover:bg-orange-dark transition-all duration-300 glow-pulse ${sizeClasses[size]} ${className}`}
    >
      <Download size={iconSizes[size]} />
      Download for Mac
    </motion.a>
  );
}
