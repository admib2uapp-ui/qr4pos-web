import { formatUtmTag } from "./utm";

export const TRANSACTIONS = [
  { id: "TXN1001", date: "2024-02-22", time: "10:30 AM", amount: 150.00, status: "Success", sender: "John Doe" },
  { id: "TXN1002", date: "2024-02-22", time: "11:15 AM", amount: 45.50, status: "Pending", sender: "Alice Smith" },
  { id: "TXN1003", date: "2024-02-21", time: "02:45 PM", amount: 1200.00, status: "Failed", sender: "Bob Johnson" },
  { id: "TXN1004", date: "2024-02-21", time: "09:00 AM", amount: 75.25, status: "Success", sender: "Cafe Delight" },
  { id: "TXN1005", date: "2024-02-20", time: "06:20 PM", amount: 320.00, status: "Success", sender: "Market Express" },
  { id: "TXN1006", date: "2024-02-20", time: "04:15 PM", amount: 95.00, status: "Pending", sender: "Sarah Connor" },
  { id: "TXN1007", date: "2024-02-19", time: "01:30 PM", amount: 210.50, status: "Failed", sender: "Tech Solutions" },
];

export const SITE_CONFIG = {
  // Replace with your live business WhatsApp number in international format (no +)
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "94777123456",
  // Drop your 30-second MP4 demo into public/demo-video.mp4 to play it automatically
  demoVideoUrl: "/demo-video.mp4",
  brandName: "QR4POS",
  domain: "qr4pos.com",
};

export function getWhatsAppDemoUrl(customMessage?: string): string {
  const baseMessage =
    customMessage ||
    "Hi QR4POS, I'd like to request a demo of the LankaQR Soundbox (Rs. 500/month, 2 months free trial).";
  const utmNote = formatUtmTag();
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(baseMessage + utmNote)}`;
}

export type BankStatus = {
  name: string;
  shortName: string;
  status: "live" | "next";
  noteKey: string;
};

export const SUPPORTED_BANKS: BankStatus[] = [
  { name: "People's Bank", shortName: "PB", status: "live", noteKey: "banks.peoples_note" },
  { name: "Bank of Ceylon (BOC)", shortName: "BOC", status: "next", noteKey: "banks.boc_note" },
  { name: "Commercial Bank", shortName: "ComBank", status: "next", noteKey: "banks.combank_note" },
];

export type PricingTier = {
  id: "starter" | "pro" | "enterprise";
  price: string;
  periodKey: string;
  trialKey: string;
  popular?: boolean;
  featureKeys: string[];
};

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    price: "Rs. 500",
    periodKey: "pricing.per_month",
    trialKey: "pricing.trial_2m",
    popular: true,
    featureKeys: [
      "pricing.starter_f1",
      "pricing.starter_f2",
      "pricing.starter_f3",
      "pricing.starter_f4",
    ],
  },
  {
    id: "pro",
    price: "Rs. 1,000",
    periodKey: "pricing.per_month",
    trialKey: "pricing.trial_2m",
    featureKeys: [
      "pricing.pro_f1",
      "pricing.pro_f2",
      "pricing.pro_f3",
      "pricing.pro_f4",
    ],
  },
  {
    id: "enterprise",
    price: "Enterprise",
    periodKey: "pricing.custom_period",
    trialKey: "pricing.enterprise_badge",
    featureKeys: [
      "pricing.ent_f1",
      "pricing.ent_f2",
      "pricing.ent_f3",
      "pricing.ent_f4",
    ],
  },
];

export type MerchantStory = {
  id: string;
  merchantName: string;
  shopName: string;
  location: string;
  segment: "retail" | "online-sellers" | "pos";
  initials: string;
  photoUrl?: string;
  monthlyVolume: string;
  monthlySaved: string;
  quoteKey: string;
  caseStudySummaryKey: string;
};

// Replace photoUrl values with real merchant portraits under /public/merchants/ once photographed
export const MERCHANT_STORIES: MerchantStory[] = [
  {
    id: "pettah-textile",
    merchantName: "Kasun Perera",
    shopName: "Lanka Mart Textiles",
    location: "Pettah, Colombo 11",
    segment: "retail",
    initials: "KP",
    monthlyVolume: "Rs. 180,000",
    monthlySaved: "Rs. 3,600",
    quoteKey: "trust.m1_quote",
    caseStudySummaryKey: "case_studies.m1_summary",
  },
  {
    id: "kandy-online",
    merchantName: "Fathima Nizar",
    shopName: "Ceylon Crafts Online",
    location: "Kandy",
    segment: "online-sellers",
    initials: "FN",
    monthlyVolume: "Rs. 95,000",
    monthlySaved: "Rs. 1,900",
    quoteKey: "trust.m2_quote",
    caseStudySummaryKey: "case_studies.m2_summary",
  },
  {
    id: "maharagama-pharmacy",
    merchantName: "Suresh Kumar",
    shopName: "City Care Pharmacy",
    location: "Maharagama",
    segment: "pos",
    initials: "SK",
    monthlyVolume: "Rs. 250,000",
    monthlySaved: "Rs. 5,000",
    quoteKey: "trust.m3_quote",
    caseStudySummaryKey: "case_studies.m3_summary",
  },
  {
    id: "galle-cafe",
    merchantName: "Dilshan Silva",
    shopName: "Fort Spice Cafe",
    location: "Galle",
    segment: "pos",
    initials: "DS",
    monthlyVolume: "Rs. 140,000",
    monthlySaved: "Rs. 2,800",
    quoteKey: "trust.m4_quote",
    caseStudySummaryKey: "case_studies.m4_summary",
  },
  {
    id: "nugegoda-fashion",
    merchantName: "Nadeesha Fernando",
    shopName: "Nugegoda Style Hub",
    location: "Nugegoda",
    segment: "online-sellers",
    initials: "NF",
    monthlyVolume: "Rs. 120,000",
    monthlySaved: "Rs. 2,400",
    quoteKey: "trust.m5_quote",
    caseStudySummaryKey: "case_studies.m5_summary",
  },
];

export const BUSINESS_TYPES = [
  { value: "retail", labelKey: "signup.biz_retail" },
  { value: "online_seller", labelKey: "signup.biz_online" },
  { value: "pos_shop", labelKey: "signup.biz_pos" },
  { value: "restaurant_cafe", labelKey: "signup.biz_cafe" },
  { value: "other", labelKey: "signup.biz_other" },
];
