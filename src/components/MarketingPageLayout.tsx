import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { NetworkBackground } from "@/components/NetworkBackground";
import React from "react";
import { useTranslation } from "react-i18next";

export function MarketingPageLayout({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation();
  const isSinhala = i18n.language.startsWith("si");

  return (
    <div
      className={`min-h-screen bg-[#002b4d] relative overflow-hidden selection:bg-[#66CC33] selection:text-white ${
        isSinhala ? "font-sinhala" : "font-sans"
      }`}
    >
      <NetworkBackground />

      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#0066FF] rounded-full blur-[120px] opacity-30" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#77DD44] rounded-full blur-[120px] opacity-20" />
      </div>

      <Navbar />
      <main className="relative z-10 pt-28 pb-16">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
