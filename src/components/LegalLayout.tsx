"use client";

import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ReactNode } from "react";

interface LegalLayoutProps {
  children: ReactNode;
}

export function LegalLayout({ children }: LegalLayoutProps) {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-6 lg:px-8">
        <div className="mx-auto max-w-3xl prose-legal">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
