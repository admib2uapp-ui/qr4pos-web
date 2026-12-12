import { DemoVideoPlayer } from "@/components/DemoVideoPlayer";
import { FaqSection } from "@/components/FaqSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { GlassCard } from "@/components/GlassCard";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { MerchantTrustBar } from "@/components/MerchantTrustBar";
import { Navbar } from "@/components/Navbar";
import { NetworkBackground } from "@/components/NetworkBackground";
import { PricingSection } from "@/components/PricingSection";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { SupportedBanksSection } from "@/components/SupportedBanksSection";
import { getWhatsAppDemoUrl } from "@/lib/constants";
import { buildSegmentUtmHref } from "@/lib/utm";
import { ArrowRight, CreditCard, MessageCircle, ShoppingBag, Store, Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function LandingPage() {
  const { t, i18n } = useTranslation();
  const isSinhala = i18n.language.startsWith("si");

  const segmentCards = [
    {
      path: "/online-sellers",
      icon: <ShoppingBag className="w-7 h-7 text-[#00ddff]" />,
      title: t("segments.online_title"),
      hook: t("segments.online_hook"),
    },
    {
      path: "/retail",
      icon: <Store className="w-7 h-7 text-[#96e6a1]" />,
      title: t("segments.retail_title"),
      hook: t("segments.retail_hook"),
    },
    {
      path: "/pos",
      icon: <CreditCard className="w-7 h-7 text-[#66CC33]" />,
      title: t("segments.pos_title"),
      hook: t("segments.pos_hook"),
    },
  ];

  return (
    <div
      id="top"
      className={`min-h-screen bg-[#002b4d] relative overflow-hidden selection:bg-[#66CC33] selection:text-white ${
        isSinhala ? "font-sinhala" : "font-sans"
      }`}
    >
      <NetworkBackground />

      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#0066FF] rounded-full blur-[120px] opacity-35 animate-pulse" />
        <div
          className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#77DD44] rounded-full blur-[120px] opacity-25 animate-pulse"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-[#00BBEE] rounded-full blur-[100px] opacity-25" />
      </div>

      <Navbar />

      {/* Hero Section with 30-Second Autoplay Demo */}
      <section className="relative pt-20 sm:pt-24 pb-10 px-6 z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-3.5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#96e6a1] text-xs font-bold backdrop-blur-sm shadow-lg">
              <Volume2 className="w-3.5 h-3.5 text-[#66CC33]" />
              <span>{t("hero.badge")}</span>
            </div>

            <h1
              className={`font-extrabold text-white leading-[1.14] ${
                isSinhala
                  ? "text-2xl sm:text-3xl lg:text-[2.25rem]"
                  : "text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-5xl"
              }`}
            >
              {t("hero.title_start")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ddff] to-[#96e6a1]">
                {t("hero.title_end")}
              </span>
            </h1>

            {/* Core Angle Callout: Bank-Independent + 1% vs 3% + Rs. 500/mo + 2 months free trial */}
            <div className="p-3 rounded-xl bg-[#001d36]/80 border border-[#66CC33]/40 space-y-1 shadow-lg">
              <p className="text-sm sm:text-base font-extrabold text-[#00ddff] leading-snug">
                {t("hero.core_angle_banks")}
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#96e6a1] leading-snug">
                {t("hero.core_angle_savings")}
              </p>
            </div>

            <p className="text-sm sm:text-[15px] text-white/80 max-w-xl leading-snug">
              {t("hero.description")}
            </p>

            {/* Primary CTA is WhatsApp Request a Demo (never force long web forms first) */}
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={getWhatsAppDemoUrl(t("whatsapp.prefill_demo"))}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#001a10] font-extrabold text-sm sm:text-base shadow-[0_10px_25px_rgba(37,211,102,0.35)] hover:scale-[1.02] transition-all inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                {t("hero.request_demo")}
              </a>

              <Link
                to="/login?mode=signup"
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00BBEE] text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-500/30 hover:scale-[1.02] transition-all inline-flex items-center gap-2"
              >
                {t("hero.start_trial")} <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            </div>

            <p className="text-xs text-white/65 font-semibold">{t("banks.live_summary")}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <DemoVideoPlayer />
          </motion.div>
        </div>
      </section>

      {/* P0 #8: Merchant Trust Bar */}
      <MerchantTrustBar />

      {/* P0 #3: Honest Supported Bank List */}
      <SupportedBanksSection />

      {/* P1: How It Works 3-Step + LankaQR Concierge */}
      <HowItWorksSection />

      {/* P0 #2: Transparent Pricing Block on Homepage */}
      <PricingSection />

      {/* P2: Interactive 3% Card vs 1% LankaQR Savings Calculator */}
      <SavingsCalculator />

      {/* P1: 3 Target Segment Hooks with UTM links */}
      <section className="py-16 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">{t("segments.title")}</h2>
            <p className="text-white/70 max-w-2xl mx-auto">{t("segments.subtitle")}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {segmentCards.map((seg) => (
              <GlassCard key={seg.path} hoverEffect className="p-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="w-13 h-13 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mb-5">
                    {seg.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{seg.title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{seg.hook}</p>
                </div>

                <Link
                  to={buildSegmentUtmHref(seg.path, "homepage_segments")}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#96e6a1] hover:text-white transition-colors"
                >
                  {t("segments.explore_cta")} <ArrowRight className="w-4 h-4" />
                </Link>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* P1: FAQ Section */}
      <FaqSection />

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
