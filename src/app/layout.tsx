import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "BPMTrainer — The First Fitness Coach That Actually Listens",
  description:
    "Chat with an AI that knows your sleep, your workouts, your nutrition — and connects the dots. No generic plans. Coaching adapted to YOUR data.",
  keywords: [
    "AI fitness coach",
    "personalized workout",
    "Apple Health",
    "fitness app",
    "AI coaching",
    "workout planner",
    "nutrition tracking",
    "sleep analysis",
  ],
  openGraph: {
    title: "BPMTrainer — The First Fitness Coach That Actually Listens",
    description:
      "Chat with an AI that knows your sleep, your workouts, your nutrition — and connects the dots.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${dmSans.variable} ${dmSerif.variable} noise-bg`}>
        {children}
      </body>
    </html>
  );
}
