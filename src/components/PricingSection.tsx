import { GlassCard } from "@/components/GlassCard";
import { PRICING_TIERS, getWhatsAppDemoUrl } from "@/lib/constants";
import { Check, MessageCircle, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export function PricingSection() {
  const { t } = useTranslation();

  return (
    <section id="pricing" className="py-20 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#66CC33]/15 border border-[#66CC33]/35 text-[#96e6a1] text-sm font-bold mb-4">
            <Sparkles className="w-4 h-4" />
            {t("pricing.trial_banner")}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{t("pricing.title")}</h2>
          <p className="text-white/70 max-w-2xl mx-auto">{t("pricing.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const nameKey =
              tier.id === "starter"
                ? "pricing.starter_name"
                : tier.id === "pro"
                  ? "pricing.pro_name"
                  : "pricing.enterprise_name";

            return (
              <GlassCard
                key={tier.id}
                hoverEffect
                className={`p-8 flex flex-col justify-between relative ${
                  tier.popular
                    ? "border-[#66CC33]/60 bg-gradient-to-b from-[#66CC33]/15 to-white/5 ring-2 ring-[#66CC33]/30"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-xl font-bold text-white">{t(nameKey)}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        tier.popular
                          ? "bg-[#66CC33] text-[#001a10]"
                          : "bg-white/10 text-[#96e6a1] border border-white/15"
                      }`}
                    >
                      {tier.popular ? t("pricing.most_popular") : t(tier.trialKey)}
                    </span>
                  </div>

                  <div className="mb-2 flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-white font-mono">{tier.price}</span>
                    <span className="text-white/60 text-sm">{t(tier.periodKey)}</span>
                  </div>
                  <p className="text-xs font-bold text-[#96e6a1] mb-6">{t(tier.trialKey)}</p>

                  <ul className="space-y-3 mb-8">
                    {tier.featureKeys.map((fKey) => (
                      <li key={fKey} className="flex items-start gap-2.5 text-sm text-white/85">
                        <Check className="w-4 h-4 text-[#66CC33] shrink-0 mt-0.5" />
                        <span>{t(fKey)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  <a
                    href={getWhatsAppDemoUrl(
                      `Hi QR4POS, I'm interested in the ${tier.price} plan (${t(nameKey)}). Please share a demo.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#001a10] font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    {t("pricing.cta_whatsapp")}
                  </a>
                  <Link
                    to={`/login?mode=signup&plan=${tier.id}`}
                    className="w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm flex items-center justify-center transition-all"
                  >
                    {t("pricing.cta_trial")}
                  </Link>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
