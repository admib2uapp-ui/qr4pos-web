import { FaqSection } from "@/components/FaqSection";
import { GlassCard } from "@/components/GlassCard";
import { MarketingPageLayout } from "@/components/MarketingPageLayout";
import { PricingSection } from "@/components/PricingSection";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { SupportedBanksSection } from "@/components/SupportedBanksSection";
import { MERCHANT_STORIES, getWhatsAppDemoUrl } from "@/lib/constants";
import {
  BadgeCheck,
  BookOpen,
  Building2,
  FileCheck2,
  MapPin,
  MessageCircle,
  Quote,
  RefreshCcw,
  ShieldCheck,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export function PricingPage() {
  const { t } = useTranslation();

  return (
    <MarketingPageLayout>
      <div className="max-w-4xl mx-auto px-6 text-center mb-4">
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#96e6a1] text-xs font-bold mb-3">
          {t("footer.pricing_page")} • Zero Hidden Fees
        </span>
      </div>
      <PricingSection />
      <SavingsCalculator />
      <SupportedBanksSection />
      <FaqSection />
    </MarketingPageLayout>
  );
}

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <MarketingPageLayout>
      <section className="px-6 py-8 max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00BBEE]/15 border border-[#00BBEE]/30 text-[#00ddff] text-xs font-bold">
            <Building2 className="w-4 h-4" />
            {t("footer.about_page")} — QR4POS (qr4pos.com)
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Built for Sri Lankan Merchants, Not Bank Lock-In
          </h1>
          <p className="text-white/75 max-w-2xl mx-auto text-base sm:text-lg">
            QR4POS builds LankaQR voice Soundbox alerts and real-time merchant verification tools so Pettah traders, retail counters, and online sellers never lose money to fake slips or 3% card fees.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <GlassCard className="p-7 space-y-3">
            <ShieldCheck className="w-8 h-8 text-[#66CC33]" />
            <h2 className="text-xl font-bold text-white">Honest Bank-Independent Architecture</h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Unlike bank-locked soundboxes that trap you inside a single bank ecosystem, QR4POS works with LankaQR national standards so customers can pay from any bank app. On the merchant side, we publish our exact rollout status transparently: <strong className="text-white">Live: People&apos;s Bank. Next: BOC, Commercial Bank.</strong>
            </p>
          </GlassCard>

          <GlassCard className="p-7 space-y-3">
            <FileCheck2 className="w-8 h-8 text-[#00ddff]" />
            <h2 className="text-xl font-bold text-white">Bank API Settlement Verification</h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Every Soundbox announcement is triggered only after bank API / settlement webhook confirmation — never from an unverified customer screenshot. Funds settle directly into your bank account; QR4POS never holds merchant funds.
            </p>
            <div className="p-4 rounded-xl bg-black/30 border border-white/10 font-mono text-xs text-[#96e6a1] space-y-1">
              <p className="text-white/50">// Sample Live Settlement Webhook Proof</p>
              <p>{`{ bank: "PeoplesBank", rail: "LankaQR", status: "COMPLETED", amount_lkr: 150.00 }`}</p>
            </div>
          </GlassCard>
        </div>

        <GlassCard className="p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold text-white">Talk Directly to Our Colombo Onboarding Team</h3>
          <p className="text-sm text-white/75 max-w-xl mx-auto">
            Need help getting a People&apos;s Bank static LankaQR? Our LankaQR Concierge walks you through every document in ~1 hour.
          </p>
          <a
            href={getWhatsAppDemoUrl("Hi QR4POS team, I'd like to speak with you about onboarding my shop.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-[#001a10] font-extrabold text-sm"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            {t("whatsapp.floating_cta")}
          </a>
        </GlassCard>
      </section>
    </MarketingPageLayout>
  );
}

export function RefundPolicyPage() {
  const { t } = useTranslation();

  return (
    <MarketingPageLayout>
      <section className="px-6 py-8 max-w-4xl mx-auto space-y-6">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#96e6a1] text-xs font-bold">
            <RefreshCcw className="w-4 h-4" />
            {t("footer.refund_page")}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white">
            Transparent Refund & Cancellation Policy
          </h1>
          <p className="text-white/70 text-sm">Last updated: December 2026 • qr4pos.com</p>
        </div>

        <GlassCard className="p-7 sm:p-9 space-y-6 text-sm sm:text-base text-white/80 leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-white mb-2">1. 2-Month Free Trial (Zero Risk)</h2>
            <p>
              Every new merchant account starts with a full 2-month free software trial on the Starter (Rs. 500/month) or Pro (Rs. 1,000/month) plan. You may cancel anytime during the 2-month trial with zero subscription charges.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white mb-2">2. Monthly Subscription Cancellation</h2>
            <p>
              After the trial period, plans renew monthly at Rs. 500/month or Rs. 1,000/month. There are no long-term lock-in contracts. Cancel via WhatsApp support or your dashboard at least 48 hours before your next billing date to stop future charges.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white mb-2">3. 14-Day Hardware Refund Guarantee</h2>
            <p>
              If a QR4POS Soundbox device fails to announce verified LankaQR payments due to a manufacturing defect or bank connectivity issue within 14 days of delivery, we provide either a free replacement unit or a 100% hardware refund upon return in original condition.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Transaction Settlement Disputes</h2>
            <p>
              LankaQR payments settle directly into your linked bank account (currently live via People&apos;s Bank). For any delayed or mismatched reference, submit a ticket directly from your Merchant Dashboard or contact Helpdesk WhatsApp with the Transaction ID.
            </p>
          </div>
        </GlassCard>
      </section>
    </MarketingPageLayout>
  );
}

export function CaseStudiesPage() {
  const { t } = useTranslation();

  return (
    <MarketingPageLayout>
      <section className="px-6 py-8 max-w-6xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            {t("footer.case_studies_page")}
          </h1>
          <p className="text-white/75 max-w-2xl mx-auto">
            How our first 5 Sri Lankan merchants save thousands every month switching counter and parcel payments to LankaQR + Soundbox.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {MERCHANT_STORIES.map((m) => (
            <GlassCard key={m.id} className="p-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00AACC] to-[#66CC33] flex items-center justify-center font-extrabold text-[#001a10]">
                    {m.initials}
                  </div>
                  <div>
                    <h2 className="font-bold text-white text-lg">{m.shopName}</h2>
                    <p className="text-xs text-white/65 flex items-center gap-1">
                      {m.merchantName} • <MapPin className="w-3 h-3" /> {m.location}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#66CC33]/15 text-[#96e6a1] text-xs font-bold">
                  <BadgeCheck className="w-3.5 h-3.5" /> Verified
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-[11px] text-white/55">Monthly LankaQR Volume</p>
                  <p className="text-base font-bold text-white font-mono">{m.monthlyVolume}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#66CC33]/15 border border-[#66CC33]/30">
                  <p className="text-[11px] text-[#96e6a1]">Fee Saved vs 3% Cards</p>
                  <p className="text-base font-bold text-[#96e6a1] font-mono">{m.monthlySaved} / mo</p>
                </div>
              </div>

              <div className="flex gap-2 items-start text-sm text-white/85">
                <Quote className="w-4 h-4 text-white/30 shrink-0 mt-1" />
                <p>{t(m.quoteKey)}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </MarketingPageLayout>
  );
}

export function BlogPage() {
  const articles = [
    {
      title: "3% Card Machine vs 1% LankaQR: How Much Do Sri Lankan Shops Lose Every Year?",
      summary:
        "A breakdown of credit/debit card MDR fees vs LankaQR 1% charges, showing why Rs. 50,000 in monthly card sales costs Rs. 1,500 instead of Rs. 500.",
      highlights: [
        "Card terminals typically charge ~3% per swipe; LankaQR charges ~1%.",
        "On Rs. 100,000 monthly sales you keep Rs. 2,000 extra every month (Rs. 24,000/year).",
        "Works with FriMi, Solo, Genie, ComBank Q+, BOC SmartPay, People's Wave & any Sri Lankan bank app.",
      ],
      link: "/pos",
      tag: "Savings Guide",
    },
    {
      title: "How to Get Your Static LankaQR from People's Bank in ~1 Hour",
      summary:
        "Exact documents to carry to the bank branch and how our free LankaQR Concierge service eliminates delays for small shops.",
      highlights: [
        "Merchant settlement currently live with People's Bank (BOC & Commercial Bank rolling out next).",
        "No registered Pvt Ltd required — sole proprietors and small counters can onboard via our Concierge.",
        "Instant loud voice confirmation eliminates Rs. 500 vs Rs. 5,000 typing mistakes.",
      ],
      link: "/retail",
      tag: "LankaQR Concierge",
    },
    {
      title: "Stopping Fake Bank Transfer Slips for Sri Lankan Online & WhatsApp Sellers",
      summary:
        "Why asking customers for screenshots slows down parcel dispatch and how automated LankaQR verification fixes trust.",
      highlights: [
        "No sharing personal bank account numbers or checking mobile SMS alerts manually.",
        "Customer scans your LankaQR, bank API confirms settlement in seconds, and you dispatch immediately.",
        "Rs. 500/month with a full 2-month free trial to test on real COD and prepaid orders.",
      ],
      link: "/online-sellers",
      tag: "Online Sellers",
    },
  ];

  return (
    <MarketingPageLayout>
      <section className="px-6 py-8 max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#00ddff] text-xs font-bold">
            <BookOpen className="w-4 h-4" />
            QR4POS Merchant Guides
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">LankaQR & Soundbox Resources</h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            Practical guides for Sri Lankan shop owners, cashiers, and WhatsApp sellers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((art) => (
            <GlassCard key={art.title} hoverEffect className="p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-1 rounded-full bg-[#00BBEE]/15 text-[#00ddff] text-xs font-bold">
                  {art.tag}
                </span>
                <h2 className="text-lg font-bold text-white leading-snug">{art.title}</h2>
                <p className="text-sm text-white/75 leading-relaxed">{art.summary}</p>
                <ul className="space-y-1.5 pt-2 border-t border-white/10 text-xs text-white/70 list-disc pl-4">
                  {art.highlights.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <Link to={art.link} className="text-sm font-bold text-[#96e6a1] hover:underline">
                Read guide & solution →
              </Link>
            </GlassCard>
          ))}
        </div>
      </section>
    </MarketingPageLayout>
  );
}
