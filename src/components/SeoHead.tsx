import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

type RouteSeo = {
  title: string;
  description: string;
  keywords: string;
  noIndex?: boolean;
  includeFaqSchema?: boolean;
};

const BASE_URL = "https://qr4pos.com";

const ROUTE_SEO: Record<string, RouteSeo> = {
  "/": {
    title: "QR4POS — LankaQR Soundbox Sri Lanka | 1% vs 3% Cards | Rs. 500/mo",
    description:
      "Accept payments via LankaQR and hear instant loud voice alerts from the QR4POS Soundbox. Any customer bank app accepted. 1% LankaQR vs 3% card fees. Rs. 500/month with 2 months free trial.",
    keywords:
      "QR4POS, LankaQR Soundbox, LankaQR voice alert Sri Lanka, QR payment speaker Colombo, People's Bank LankaQR, 1% LankaQR fee, LankaQR සවුන්ඩ්බොක්ස්",
    includeFaqSchema: true,
  },
  "/online-sellers": {
    title: "QR4POS for Online & WhatsApp Sellers Sri Lanka | No Payment Slips",
    description:
      "No payment slips needed, no sharing bank account numbers. Customer pays via LankaQR, QR4POS verifies instantly, and you dispatch the parcel.",
    keywords:
      "Sri Lanka online seller payments, stop fake bank transfer slips, LankaQR WhatsApp sellers, QR4POS online sellers",
  },
  "/retail": {
    title: "QR4POS Soundbox for Retail Counters | Loud Voice Payment Alerts",
    description:
      "Stop the Rs. 500 vs Rs. 5,000 typing typo. LankaQR payments are announced loudly by voice so cashiers never check a phone.",
    keywords:
      "LankaQR Soundbox retail shop, Pettah shop QR voice box, Sri Lanka cashier QR alert, QR4POS retail",
  },
  "/pos": {
    title: "1% LankaQR vs 3% Card Machine for POS Shops | QR4POS Sri Lanka",
    description:
      "Cards take 3%. LankaQR takes 1%. On Rs. 50,000 monthly sales you save Rs. 1,000 with QR4POS POS & Soundbox integration.",
    keywords:
      "1% LankaQR vs 3% card machine Sri Lanka, POS QR integration Sri Lanka, reduce card MDR fee, QR4POS POS",
  },
  "/pricing": {
    title: "Transparent Pricing — Rs. 500 / Rs. 1,000 / Enterprise | QR4POS",
    description:
      "No hidden fees. Starter Rs. 500/month, Soundbox Pro Rs. 1,000/month, and Enterprise. Every plan starts with a 2-month free trial.",
    keywords: "QR4POS pricing, LankaQR Soundbox price Sri Lanka, Rs 500 Soundbox",
    includeFaqSchema: true,
  },
  "/case-studies": {
    title: "Sri Lankan Merchant Case Studies | QR4POS LankaQR Soundbox",
    description:
      "See how Sri Lankan retail counters, pharmacies, cafes, and online sellers save thousands monthly switching to 1% LankaQR.",
    keywords: "QR4POS reviews, Sri Lanka merchant LankaQR case studies",
  },
  "/blog": {
    title: "LankaQR & Soundbox Merchant Guides Sri Lanka | QR4POS Blog",
    description:
      "Practical guides on 1% LankaQR vs 3% card fees, setting up People's Bank static LankaQR in ~1 hour, and stopping fake transfer slips.",
    keywords:
      "how to get LankaQR Sri Lanka, LankaQR 1% fee guide, People's Bank LankaQR setup, QR4POS blog",
  },
  "/about": {
    title: "Who We Are — Bank-Independent LankaQR Fintech | QR4POS",
    description:
      "Meet QR4POS (qr4pos.com). Honest bank rollout (Live: People's Bank; Next: BOC, Commercial Bank) and real-time LankaQR voice alerts.",
    keywords: "about QR4POS, qr4pos.com Sri Lanka, LankaQR fintech",
  },
  "/refund-policy": {
    title: "Refund & Cancellation Policy | QR4POS",
    description:
      "2-month free trial with zero lock-in, monthly subscription cancellation, and 14-day hardware defect refund guarantee.",
    keywords: "QR4POS refund policy, QR4POS cancellation",
  },
  "/login": {
    title: "Merchant Login & 2-Month Free Trial Signup | QR4POS",
    description: "Sign in to your QR4POS dashboard or start your 2-month free trial via WhatsApp OTP.",
    keywords: "QR4POS login, QR4POS signup",
    noIndex: true,
  },
  "/signup": {
    title: "Start 2-Month Free Trial | QR4POS",
    description: "Fast 3-step WhatsApp OTP onboarding for QR4POS LankaQR Soundbox.",
    keywords: "QR4POS free trial signup",
    noIndex: true,
  },
  "/dashboard": {
    title: "Merchant Dashboard | QR4POS",
    description: "View your LankaQR transactions and settlements.",
    keywords: "QR4POS dashboard",
    noIndex: true,
  },
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function SeoHead() {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const meta = ROUTE_SEO[cleanPath] || ROUTE_SEO["/"];
    const canonicalUrl = `${BASE_URL}${cleanPath === "/" ? "/" : cleanPath}`;

    document.title = meta.title;
    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "keywords", meta.keywords);
    upsertMeta("name", "robots", meta.noIndex ? "noindex, nofollow" : "index, follow");

    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", canonicalUrl);

    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    // Dynamic FAQPage JSON-LD for Google Rich Results
    const existingFaq = document.getElementById("qr4pos-jsonld-faq");
    if (meta.includeFaqSchema) {
      const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: t("faq.q1"),
            acceptedAnswer: { "@type": "Answer", text: t("faq.a1") },
          },
          {
            "@type": "Question",
            name: t("faq.q2"),
            acceptedAnswer: { "@type": "Answer", text: t("faq.a2") },
          },
          {
            "@type": "Question",
            name: t("faq.q3"),
            acceptedAnswer: { "@type": "Answer", text: t("faq.a3") },
          },
          {
            "@type": "Question",
            name: t("faq.q4"),
            acceptedAnswer: { "@type": "Answer", text: t("faq.a4") },
          },
          {
            "@type": "Question",
            name: t("faq.q5"),
            acceptedAnswer: { "@type": "Answer", text: t("faq.a5") },
          },
        ],
      };
      const script = existingFaq || document.createElement("script");
      script.id = "qr4pos-jsonld-faq";
      script.setAttribute("type", "application/ld+json");
      script.textContent = JSON.stringify(faqSchema);
      if (!existingFaq) {
        document.head.appendChild(script);
      }
    } else if (existingFaq) {
      existingFaq.remove();
    }
  }, [pathname, i18n.language, t]);

  return null;
}
