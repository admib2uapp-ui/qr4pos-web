import { GlassCard } from "@/components/GlassCard";
import { Calculator } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export function SavingsCalculator() {
  const { t } = useTranslation();
  const [monthlySales, setMonthlySales] = useState(50000);

  const cardFee = Math.round(monthlySales * 0.03);
  const qrFee = Math.round(monthlySales * 0.01);
  const monthlySavings = cardFee - qrFee;
  const yearlySavings = monthlySavings * 12;
  const netAfterSub = monthlySavings - 500;

  return (
    <section id="calculator" className="py-16 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <GlassCard className="p-8 md:p-10 border-[#66CC33]/35">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-xl bg-[#66CC33]/20 border border-[#66CC33]/40 flex items-center justify-center">
              <Calculator className="w-5 h-5 text-[#96e6a1]" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">{t("calculator.title")}</h2>
              <p className="text-sm text-white/70">{t("calculator.subtitle")}</p>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label htmlFor="sales-slider" className="text-sm font-semibold text-white/85">
                  {t("calculator.monthly_sales")}
                </label>
                <span className="text-2xl font-extrabold text-[#96e6a1] font-mono">
                  Rs. {monthlySales.toLocaleString()}
                </span>
              </div>
              <input
                id="sales-slider"
                type="range"
                min={25000}
                max={1000000}
                step={5000}
                value={monthlySales}
                onChange={(e) => setMonthlySales(Number(e.target.value))}
                className="w-full accent-[#66CC33] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-white/45 font-mono mt-1">
                <span>Rs. 25,000</span>
                <span>Rs. 250,000</span>
                <span>Rs. 500,000</span>
                <span>Rs. 1,000,000</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-400/25">
                <p className="text-xs text-red-200/80 mb-1">{t("calculator.card_fee")}</p>
                <p className="text-xl font-bold text-red-300 font-mono">Rs. {cardFee.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-[#00BBEE]/10 border border-[#00BBEE]/25">
                <p className="text-xs text-[#00ddff]/80 mb-1">{t("calculator.lankaqr_fee")}</p>
                <p className="text-xl font-bold text-[#00ddff] font-mono">Rs. {qrFee.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-[#66CC33]/15 border border-[#66CC33]/40">
                <p className="text-xs text-[#96e6a1] mb-1">{t("calculator.monthly_savings")}</p>
                <p className="text-2xl font-extrabold text-[#96e6a1] font-mono">
                  Rs. {monthlySavings.toLocaleString()}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/10 border border-white/20">
                <p className="text-xs text-white/75 mb-1">{t("calculator.yearly_savings")}</p>
                <p className="text-2xl font-extrabold text-white font-mono">
                  Rs. {yearlySavings.toLocaleString()}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/75 text-center pt-2">
              {t("calculator.net_after_sub")}:{" "}
              <span className="font-bold font-mono text-[#96e6a1]">
                {netAfterSub >= 0 ? `+Rs. ${netAfterSub.toLocaleString()}/mo` : `Rs. ${netAfterSub.toLocaleString()}/mo`}
              </span>
            </p>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
