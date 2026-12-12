import { DemoVideoPlayer } from "@/components/DemoVideoPlayer";
import { GlassCard } from "@/components/GlassCard";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { MarketingPageLayout } from "@/components/MarketingPageLayout";
import { PricingSection } from "@/components/PricingSection";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { SupportedBanksSection } from "@/components/SupportedBanksSection";
import { getWhatsAppDemoUrl } from "@/lib/constants";
import { ArrowRight, CheckCircle2, CreditCard, MessageCircle, ShoppingBag, Store } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export type SegmentKey = "online-sellers" | "retail" | "pos";

const SEGMENT_META: Record<
  SegmentKey,
  {
    badge: string;
    titleKey: string;
    hookKey: string;
    bullets: string[];
    whatsappText: string;
    showCalculator?: boolean;
  }
> = {
  "online-sellers": {
    badge: "Online / WhatsApp Sellers • /online-sellers",
    titleKey: "segments.online_title",
    hookKey: "segments.online_hook",
    bullets: [
      "Stop verifying edited screenshots or bank transfer slips manually",
      "Customers scan LankaQR from any Sri Lankan bank app — no sharing bank account numbers",
      "Instant Soundbox & dashboard confirmation so you dispatch parcels faster",
      "Rs. 500/month with a 2-month free trial — test on real COD/prepaid orders",
    ],
    whatsappText:
      "Hi QR4POS, I run an online/WhatsApp store and want a demo (no payment slips, instant LankaQR verification).",
  },
  retail: {
    badge: "Retail Counters • /retail",
    titleKey: "segments.retail_title",
    hookKey: "segments.retail_hook",
    bullets: [
      "Loud voice announcement of exact rupees prevents Rs. 500 vs Rs. 5,000 typing typos",
      "Cashiers never need to pick up or check a personal mobile phone during rush hours",
      "Works with any customer bank app (FriMi, Solo, Genie, Q+, SmartPay, People's Wave)",
      "Live: People's Bank merchant settlement + free LankaQR Concierge setup (~1 hour)",
    ],
    whatsappText:
      "Hi QR4POS, I run a retail shop counter and want a Soundbox demo for loud voice alerts.",
  },
  pos: {
    badge: "Card-Accepting Shops • /pos",
    titleKey: "segments.pos_title",
    hookKey: "segments.pos_hook",
    bullets: [
      "Save 2% on every bill: 1% LankaQR vs 3% credit/debit card POS fees",
      "On Rs. 50,000 monthly sales you save Rs. 1,000; on Rs. 250,000 you save Rs. 5,000",
      "POS billing integration available on Pro (Rs. 1,000/mo) and Enterprise plans",
      "Keep your card terminal for tourists while shifting local bills to 1% LankaQR",
    ],
    whatsappText:
      "Hi QR4POS, I accept cards today (3%) and want to switch bills to 1% LankaQR Soundbox.",
    showCalculator: true,
  },
};

export default function SegmentPage({ segment }: { segment: SegmentKey }) {
  const { t } = useTranslation();
  const meta = SEGMENT_META[segment];

  const Icon =
    segment === "online-sellers" ? ShoppingBag : segment === "retail" ? Store : CreditCard;

  return (
    <MarketingPageLayout>
      <section className="px-6 py-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#96e6a1] text-xs font-bold">
              <Icon className="w-4 h-4" />
              <span>{meta.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {t(meta.titleKey)}
            </h1>

            <div className="p-5 rounded-2xl bg-[#001d36]/85 border border-[#66CC33]/40">
              <p className="text-lg sm:text-xl font-bold text-[#96e6a1] leading-snug">
                “{t(meta.hookKey)}”
              </p>
            </div>

            <ul className="space-y-3">
              {meta.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-white/85">
                  <CheckCircle2 className="w-5 h-5 text-[#66CC33] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={getWhatsAppDemoUrl(meta.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-[#001a10] font-extrabold text-base inline-flex items-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                {t("hero.request_demo")}
              </a>

              <Link
                to={`/login?mode=signup&segment=${segment}`}
                className="px-6 py-4 rounded-2xl bg-gradient-to-r from-[#0066FF] to-[#00BBEE] text-white font-bold text-base inline-flex items-center gap-2"
              >
                {t("hero.start_trial")} <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <DemoVideoPlayer />
          </div>
        </div>
      </section>

      {meta.showCalculator && <SavingsCalculator />}

      <SupportedBanksSection />
      <HowItWorksSection />
      <PricingSection />

      <section className="px-6 py-6">
        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-6 text-center text-sm text-white/75">
            {t("hero.core_angle_banks")} • {t("hero.core_angle_savings")}
          </GlassCard>
        </div>
      </section>
    </MarketingPageLayout>
  );
}
