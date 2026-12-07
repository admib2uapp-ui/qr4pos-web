import { Logo } from "@/components/Logo";
import { getWhatsAppDemoUrl } from "@/lib/constants";
import { buildSegmentUtmHref } from "@/lib/utm";
import { ChevronDown, Globe, LayoutDashboard, LogOut, Menu, MessageCircle, User, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [segmentsOpen, setSegmentsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const { user, merchant, signOut } = useAuth();

  const isLogin = location.pathname === "/login";
  const isDashboard = location.pathname === "/dashboard";
  const currentLang = (i18n.language || "si").split("-")[0];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setLangMenuOpen(false);
  };

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };

  const scrollToSection = (id: string) => {
    if (location.pathname !== "/") {
      window.location.href = `/#${id}`;
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const languages = [
    { code: "si", label: "සිංහල" },
    { code: "ta", label: "தமிழ்" },
    { code: "en", label: "English" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-2.5">
      <div className="max-w-7xl mx-auto backdrop-blur-md bg-[#00203d]/85 border border-white/15 rounded-2xl px-4 sm:px-5 py-2 flex items-center justify-between shadow-lg">
        <Link to="/" className="hover:opacity-90 transition-opacity shrink-0">
          <Logo />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-5">
          {!isDashboard && (
            <>
              <button
                onClick={() => scrollToSection("how-it-works")}
                className="text-white/80 hover:text-white font-medium transition-colors text-sm"
              >
                {t("nav.how_it_works")}
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="text-white/80 hover:text-white font-medium transition-colors text-sm"
              >
                {t("nav.pricing")}
              </button>
              <button
                onClick={() => scrollToSection("banks")}
                className="text-white/80 hover:text-white font-medium transition-colors text-sm"
              >
                {t("nav.banks")}
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-white/80 hover:text-white font-medium transition-colors text-sm"
              >
                {t("nav.faq")}
              </button>

              {/* Solutions Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setSegmentsOpen(!segmentsOpen)}
                  className="flex items-center gap-1 text-white/80 hover:text-white font-medium transition-colors text-sm"
                >
                  <span>{t("nav.segments")}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                {segmentsOpen && (
                  <div className="absolute top-full left-0 mt-2 w-60 bg-[#00284d] border border-white/15 rounded-xl shadow-2xl overflow-hidden z-50">
                    <Link
                      to={buildSegmentUtmHref("/online-sellers")}
                      onClick={() => setSegmentsOpen(false)}
                      className="block px-4 py-2.5 text-sm text-white hover:bg-white/10 transition-colors"
                    >
                      {t("segments.online_title")}
                    </Link>
                    <Link
                      to={buildSegmentUtmHref("/retail")}
                      onClick={() => setSegmentsOpen(false)}
                      className="block px-4 py-2.5 text-sm text-white hover:bg-white/10 transition-colors"
                    >
                      {t("segments.retail_title")}
                    </Link>
                    <Link
                      to={buildSegmentUtmHref("/pos")}
                      onClick={() => setSegmentsOpen(false)}
                      className="block px-4 py-2.5 text-sm text-white hover:bg-white/10 transition-colors"
                    >
                      {t("segments.pos_title")}
                    </Link>
                    <Link
                      to="/about"
                      onClick={() => setSegmentsOpen(false)}
                      className="block px-4 py-2.5 text-sm text-white/80 hover:bg-white/10 border-t border-white/10 transition-colors"
                    >
                      {t("nav.about")}
                    </Link>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Language Switcher - Sinhala Default */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-2 text-white/90 hover:text-white font-medium transition-colors px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
            >
              <Globe className="w-4 h-4 text-[#96e6a1]" />
              <span className="text-xs font-bold uppercase">{currentLang}</span>
            </button>

            {langMenuOpen && (
              <div className="absolute top-full right-0 mt-2 w-36 bg-[#00284d] border border-white/15 rounded-xl shadow-xl overflow-hidden z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`w-full text-left px-4 py-2.5 text-sm text-white hover:bg-white/10 transition-colors ${
                      currentLang === lang.code ? "bg-[#66CC33]/20 text-[#96e6a1] font-bold" : ""
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {!isDashboard && (
            <a
              href={getWhatsAppDemoUrl(t("whatsapp.prefill_demo"))}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#001a10] font-extrabold text-xs inline-flex items-center gap-1.5 shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              {t("nav.request_demo")}
            </a>
          )}

          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
              >
                <User className="w-4 h-4" />
                <span className="text-sm">{merchant?.merchant_name || user.email?.split("@")[0] || "Merchant"}</span>
              </button>

              {userMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-[#00284d] border border-white/15 rounded-xl shadow-xl overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-xs text-white/60 truncate">{user.email || user.phone}</p>
                  </div>
                  {!isDashboard && (
                    <Link
                      to="/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors flex items-center gap-2"
                    >
                      <LayoutDashboard className="w-4 h-4" /> {t("nav.dashboard")}
                    </Link>
                  )}
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" /> {t("nav.logout")}
                  </button>
                </div>
              )}
            </div>
          ) : isDashboard ? (
            <Link
              to="/"
              className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 transition-all text-sm"
            >
              {t("nav.logout")}
            </Link>
          ) : (
            !isLogin && (
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold transition-all text-sm"
              >
                {t("nav.login")}
              </Link>
            )
          )}
        </div>

        {/* Mobile Quick Language + Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1 border border-white/10">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`px-2 py-1 rounded text-[11px] font-bold transition-colors ${
                  currentLang === lang.code ? "bg-[#66CC33] text-[#001a10]" : "text-white/75"
                }`}
              >
                {lang.code.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className="text-white p-1"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-24 left-4 right-4 bg-[#00284d]/95 backdrop-blur-xl border border-white/15 rounded-2xl p-6 flex flex-col gap-3 lg:hidden shadow-2xl z-40">
          <button
            onClick={() => {
              scrollToSection("how-it-works");
              setIsOpen(false);
            }}
            className="text-left text-white font-medium text-base py-1"
          >
            {t("nav.how_it_works")}
          </button>
          <button
            onClick={() => {
              scrollToSection("pricing");
              setIsOpen(false);
            }}
            className="text-left text-white font-medium text-base py-1"
          >
            {t("nav.pricing")}
          </button>
          <button
            onClick={() => {
              scrollToSection("banks");
              setIsOpen(false);
            }}
            className="text-left text-white font-medium text-base py-1"
          >
            {t("nav.banks")}
          </button>
          <button
            onClick={() => {
              scrollToSection("faq");
              setIsOpen(false);
            }}
            className="text-left text-white font-medium text-base py-1"
          >
            {t("nav.faq")}
          </button>

          <div className="border-t border-white/10 pt-3 space-y-2">
            <p className="text-xs uppercase tracking-wider text-white/50 font-bold">{t("nav.segments")}</p>
            <Link
              to={buildSegmentUtmHref("/online-sellers")}
              onClick={() => setIsOpen(false)}
              className="block text-sm text-white/85 py-1"
            >
              {t("segments.online_title")}
            </Link>
            <Link
              to={buildSegmentUtmHref("/retail")}
              onClick={() => setIsOpen(false)}
              className="block text-sm text-white/85 py-1"
            >
              {t("segments.retail_title")}
            </Link>
            <Link
              to={buildSegmentUtmHref("/pos")}
              onClick={() => setIsOpen(false)}
              className="block text-sm text-white/85 py-1"
            >
              {t("segments.pos_title")}
            </Link>
          </div>

          <a
            href={getWhatsAppDemoUrl(t("whatsapp.prefill_demo"))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="mt-2 text-center px-5 py-3 rounded-xl bg-[#25D366] text-[#001a10] font-extrabold flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-current" /> {t("nav.request_demo")}
          </a>

          {user ? (
            <>
              {!isDashboard && (
                <Link
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="text-center px-5 py-3 rounded-xl bg-gradient-to-r from-[#00AACC] to-[#66CC33] text-white font-bold flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" /> {t("nav.dashboard")}
                </Link>
              )}
              <button
                onClick={() => {
                  handleSignOut();
                  setIsOpen(false);
                }}
                className="text-center px-5 py-3 rounded-xl bg-white/10 text-white font-bold flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> {t("nav.logout")}
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="text-center px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-bold"
            >
              {t("nav.login")}
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
