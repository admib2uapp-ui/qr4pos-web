import { LiveUserCounter } from "@/components/LiveUserCounter";
import { Logo } from "@/components/Logo";
import { Globe, Menu, X, LogOut, User, LayoutDashboard } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const { user, merchant, signOut } = useAuth();
  const navigate = useNavigate();

  const isLogin = location.pathname === "/login";
  const isDashboard = location.pathname === "/dashboard";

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
    { code: "en", label: "English" },
    { code: "si", label: "සිංහල" },
    { code: "ta", label: "தமிழ்" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl px-6 py-3 flex items-center justify-between shadow-lg">
        <Link to="/" className="hover:opacity-90 transition-opacity">
          <Logo />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {!isDashboard && (
            <>
              <button onClick={() => scrollToSection("top")} className="text-white/80 hover:text-white font-medium transition-colors text-sm">
                {t("nav.home")}
              </button>
              <button onClick={() => scrollToSection("features")} className="text-white/80 hover:text-white font-medium transition-colors text-sm">
                {t("nav.features")}
              </button>
              <button onClick={() => scrollToSection("download")} className="text-white/80 hover:text-white font-medium transition-colors text-sm">
                {t("nav.download")}
              </button>
            </>
          )}

          <LiveUserCounter />

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-2 text-white/80 hover:text-white font-medium transition-colors px-3 py-2 rounded-lg hover:bg-white/5"
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase text-sm">{i18n.language.split("-")[0]}</span>
            </button>

            {langMenuOpen && (
              <div className="absolute top-full right-0 mt-2 w-32 bg-[#003366] border border-white/10 rounded-xl shadow-xl overflow-hidden z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors ${
                      i18n.language === lang.code ? "bg-white/10 font-bold" : ""
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
              >
                <User className="w-4 h-4" />
                <span className="text-sm">{merchant?.merchant_name || user.email?.split('@')[0]}</span>
              </button>

              {userMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-[#003366] border border-white/10 rounded-xl shadow-xl overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-sm text-white/50">{user.email}</p>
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
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#00AACC] to-[#66CC33] text-white font-bold shadow-lg hover:shadow-[#66CC33]/40 hover:scale-105 transition-all text-sm"
              >
                {t("nav.login")}
              </Link>
            )
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-24 left-6 right-6 bg-[#003366]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-4 md:hidden shadow-2xl z-40">
          <button onClick={() => { scrollToSection("top"); setIsOpen(false); }} className="text-left text-white font-medium text-lg">
            {t("nav.home")}
          </button>
          <button onClick={() => { scrollToSection("features"); setIsOpen(false); }} className="text-left text-white font-medium text-lg">
            {t("nav.features")}
          </button>
          <button onClick={() => { scrollToSection("download"); setIsOpen(false); }} className="text-left text-white font-medium text-lg">
            {t("nav.download")}
          </button>
          
          <div className="flex gap-2 justify-center py-2 border-t border-white/10 border-b">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`px-3 py-1 rounded-lg text-sm text-white ${
                  i18n.language === lang.code ? "bg-white/20 font-bold" : "hover:bg-white/10"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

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
                onClick={() => { handleSignOut(); setIsOpen(false); }}
                className="text-center px-5 py-3 rounded-xl bg-white/10 text-white font-bold flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> {t("nav.logout")}
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="text-center px-5 py-3 rounded-xl bg-gradient-to-r from-[#00AACC] to-[#66CC33] text-white font-bold"
            >
              {t("nav.login")}
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
