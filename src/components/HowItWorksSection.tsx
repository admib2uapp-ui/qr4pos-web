import { GlassCard } from "@/components/GlassCard";
import { getWhatsAppDemoUrl } from "@/lib/constants";
import { Headphones, Landmark, MessageCircle, QrCode, Volume2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export function HowItWorksSection() {
  const { t } = useTranslation();

  const steps = [
    {
      icon: <Landmark className="w-7 h-7 text-[#00ddff]" />,
      title: t("how_it_works.step1_title"),
      desc: t("how_it_works.step1_desc"),
    },
    {
      icon: <QrCode className="w-7 h-7 text-[#96e6a1]" />,
      title: t("how_it_works.step2_title"),
      desc: t("how_it_works.step2_desc"),
    },
    {
      icon: <Volume2 className="w-7 h-7 text-[#66CC33]" />,
      title: t("how_it_works.step3_title"),
      desc: t("how_it_works.step3_desc"),
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{t("how_it_works.title")}</h2>
          <p className="text-white/70 max-w-2xl mx-auto">{t("how_it_works.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {steps.map((step, idx) => (
            <GlassCard key={idx} hoverEffect className="p-8 relative">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mb-5">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-white/75 text-sm leading-relaxed">{step.desc}</p>
            </GlassCard>
          ))}
        </div>

        {/* LankaQR Concierge Offer */}
        <GlassCard className="p-8 md:p-10 bg-gradient-to-r from-[#0055FF]/20 via-[#00AACC]/15 to-[#66CC33]/20 border-[#00ddff]/35">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ddff]/15 border border-[#00ddff]/30 text-[#00ddff] text-xs font-extrabold">
                <Headphones className="w-3.5 h-3.5" />
                {t("how_it_works.concierge_badge")}
              </span>
              <h3 className="text-2xl font-bold text-white">{t("how_it_works.concierge_title")}</h3>
              <p className="text-white/80 text-sm leading-relaxed">{t("how_it_works.concierge_desc")}</p>
            </div>
            <a
              href={getWhatsAppDemoUrl("Hi QR4POS, I need LankaQR Concierge help to set up my static LankaQR (~1 hour).")}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#001a10] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              {t("how_it_works.concierge_cta")}
            </a>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
