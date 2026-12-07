import { GlassCard } from "@/components/GlassCard";
import { SUPPORTED_BANKS } from "@/lib/constants";
import { Building2, CheckCircle2, Clock, ShieldAlert, Smartphone } from "lucide-react";
import { useTranslation } from "react-i18next";

export function SupportedBanksSection() {
  const { t } = useTranslation();

  return (
    <section id="banks" className="py-16 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00BBEE]/15 border border-[#00BBEE]/30 text-[#00ddff] text-sm font-bold mb-4">
            <Building2 className="w-4 h-4" />
            {t("banks.live_summary")}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t("banks.title")}</h2>
          <p className="text-white/70 max-w-2xl mx-auto">{t("banks.subtitle")}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {SUPPORTED_BANKS.map((bank) => {
            const isLive = bank.status === "live";
            return (
              <GlassCard
                key={bank.name}
                className={`p-6 border ${
                  isLive
                    ? "border-[#66CC33]/50 bg-[#66CC33]/10"
                    : "border-white/15 bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center font-extrabold text-sm ${
                        isLive
                          ? "bg-[#66CC33] text-[#001a10]"
                          : "bg-white/10 text-white/80"
                      }`}
                    >
                      {bank.shortName}
                    </div>
                    <h3 className="text-lg font-bold text-white">{bank.name}</h3>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${
                      isLive
                        ? "bg-[#66CC33]/20 text-[#96e6a1] border border-[#66CC33]/40"
                        : "bg-amber-400/15 text-amber-300 border border-amber-400/30"
                    }`}
                  >
                    {isLive ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                    {isLive ? t("banks.live_badge") : t("banks.next_badge")}
                  </span>
                </div>
                <p className="text-sm text-white/75 leading-relaxed">{t(bank.noteKey)}</p>
              </GlassCard>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <GlassCard className="p-6 flex items-start gap-4 border-white/15">
            <div className="w-11 h-11 rounded-xl bg-[#00BBEE]/15 border border-[#00BBEE]/30 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5 text-[#00ddff]" />
            </div>
            <div>
              <h4 className="font-bold text-white mb-1">{t("banks.customer_side_title")}</h4>
              <p className="text-sm text-white/75 leading-relaxed">{t("banks.customer_side_desc")}</p>
            </div>
          </GlassCard>

          <GlassCard className="p-6 flex items-start gap-4 border-amber-400/30 bg-amber-500/5">
            <div className="w-11 h-11 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h4 className="font-bold text-amber-200 mb-1">{t("banks.live_summary")}</h4>
              <p className="text-sm text-white/75 leading-relaxed">{t("banks.honesty_note")}</p>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
