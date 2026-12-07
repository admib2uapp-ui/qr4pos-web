import { Logo } from "@/components/Logo";
import { buildSegmentUtmHref } from "@/lib/utm";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="py-12 px-6 border-t border-white/10 bg-[#001a33]/60 relative z-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
        <div className="md:col-span-2 space-y-3">
          <Logo />
          <p className="text-sm text-white/65 max-w-md">{t("footer.tagline")}</p>
          <p className="text-xs font-semibold text-[#96e6a1]">{t("banks.live_summary")}</p>
        </div>

        <div className="space-y-2.5 text-sm">
          <h4 className="font-bold text-white mb-3">{t("footer.solutions_links")}</h4>
          <ul className="space-y-2 text-white/70">
            <li>
              <Link to={buildSegmentUtmHref("/online-sellers")} className="hover:text-white transition-colors">
                {t("segments.online_title")}
              </Link>
            </li>
            <li>
              <Link to={buildSegmentUtmHref("/retail")} className="hover:text-white transition-colors">
                {t("segments.retail_title")}
              </Link>
            </li>
            <li>
              <Link to={buildSegmentUtmHref("/pos")} className="hover:text-white transition-colors">
                {t("segments.pos_title")}
              </Link>
            </li>
            <li>
              <Link to="/case-studies" className="hover:text-white transition-colors">
                {t("footer.case_studies_page")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 text-sm">
          <h4 className="font-bold text-white mb-3">{t("footer.trust_links")}</h4>
          <ul className="space-y-2 text-white/70">
            <li>
              <Link to="/pricing" className="hover:text-white transition-colors">
                {t("footer.pricing_page")}
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-colors">
                {t("footer.about_page")}
              </Link>
            </li>
            <li>
              <Link to="/refund-policy" className="hover:text-white transition-colors">
                {t("footer.refund_page")}
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-white transition-colors">
                {t("footer.blog_page")}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-3 text-white/45 text-xs">
        <p>{t("footer.rights")}</p>
        <p>{t("hero.core_angle_savings")}</p>
      </div>
    </footer>
  );
}
