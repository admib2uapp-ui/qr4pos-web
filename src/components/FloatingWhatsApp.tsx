import { getWhatsAppDemoUrl } from "@/lib/constants";
import { MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

export function FloatingWhatsApp() {
  const { t } = useTranslation();

  return (
    <a
      href={getWhatsAppDemoUrl(t("whatsapp.prefill_demo"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp.floating_cta")}
      className="fixed bottom-4 right-4 z-50 group flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#001a10] font-bold shadow-[0_10px_35px_rgba(37,211,102,0.45)] hover:scale-105 active:scale-95 transition-all border border-white/30"
    >
      <span className="relative flex items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40" />
        <MessageCircle className="w-5 h-5 fill-current relative" />
      </span>
      <span className="flex flex-col leading-tight text-left">
        <span className="text-[9px] uppercase tracking-wider opacity-80 font-extrabold">
          {t("whatsapp.sub_label")}
        </span>
        <span className="text-xs sm:text-sm font-extrabold">{t("whatsapp.floating_cta")}</span>
      </span>
    </a>
  );
}
