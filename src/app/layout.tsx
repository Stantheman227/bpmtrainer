import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "BPMTrainer — Your AI Coach That Knows Your Body",
  description:
    "BPMTrainer is an AI fitness coach with Apple Health integration. Chat-based coaching adapted to your real data. Join the Alpha now.",
  keywords: [
    "AI fitness coach",
    "Apple Health",
    "personalized workout",
    "fitness app",
    "AI coaching",
    "BPMTrainer",
  ],
  openGraph: {
    title: "BPMTrainer — Your AI Coach That Knows Your Body",
    description:
      "AI fitness coaching powered by your Apple Health data. Join the Alpha.",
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
      <body className={spaceGrotesk.variable}>
        {children}
      </body>
    </html>
  );
}
