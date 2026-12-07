import { GlassCard } from "@/components/GlassCard";
import { MERCHANT_STORIES } from "@/lib/constants";
import { BadgeCheck, MapPin, Quote } from "lucide-react";
import { useTranslation } from "react-i18next";

export function MerchantTrustBar() {
  const { t } = useTranslation();
  const topThree = MERCHANT_STORIES.slice(0, 3);

  return (
    <section className="py-16 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">{t("trust.title")}</h2>
          <p className="text-white/65 max-w-2xl mx-auto">{t("trust.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {topThree.map((merchant) => (
            <GlassCard key={merchant.id} hoverEffect className="p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#96e6a1] bg-[#66CC33]/15 border border-[#66CC33]/30 px-2.5 py-1 rounded-full">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    {t("trust.verified_badge")}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#00ddff]">
                    {merchant.monthlySaved} {t("trust.saved_label")}
                  </span>
                </div>

                <Quote className="w-5 h-5 text-white/30 mb-2" />
                <p className="text-sm text-white/90 leading-relaxed">{t(merchant.quoteKey)}</p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                {merchant.photoUrl ? (
                  <img
                    src={merchant.photoUrl}
                    alt={`${merchant.merchantName} - ${merchant.shopName}`}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#66CC33]/60"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00AACC] to-[#66CC33] flex items-center justify-center font-extrabold text-[#001a10] text-sm border-2 border-white/30 shrink-0">
                    {merchant.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-bold text-white text-sm truncate">{merchant.shopName}</p>
                  <p className="text-xs text-white/70 truncate">{merchant.merchantName}</p>
                  <p className="text-[11px] text-white/50 flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3" /> {merchant.location}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
