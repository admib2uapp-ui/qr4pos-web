import { GlassCard } from "@/components/GlassCard";
import { Navbar } from "@/components/Navbar";
import { NetworkBackground } from "@/components/NetworkBackground";
import { ArrowRight, Download, ShieldCheck, Smartphone, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function LandingPage() {
  const { t, i18n } = useTranslation();
  const isSinhala = i18n.language === 'si';

  return (
    <div className="min-h-screen bg-[#002b4d] relative overflow-hidden font-sans selection:bg-[#66CC33] selection:text-white">
      <NetworkBackground />
      
      {/* Background Gradients - Brightened for happy tone */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#0066FF] rounded-full blur-[120px] opacity-40 animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#77DD44] rounded-full blur-[120px] opacity-30 animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-[#00BBEE] rounded-full blur-[100px] opacity-30" />
      </div>

      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-[#96e6a1] font-medium mb-6 backdrop-blur-sm shadow-lg">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#66CC33] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#66CC33]"></span>
              </span>
              {t("hero.badge")}
            </div>
            <h1 className={`text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 ${isSinhala ? 'font-sinhala' : ''}`}>
              {t("hero.title_start")} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ddff] to-[#96e6a1]">
                {t("hero.title_end")}
              </span>
            </h1>
            <p className={`text-lg text-white/80 mb-8 max-w-xl leading-relaxed ${isSinhala ? 'font-sinhala' : ''}`}>
              {t("hero.description")}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/login?mode=signup"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#0066FF] to-[#00BBEE] text-white font-bold text-lg shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 transition-all flex items-center gap-2 animate-gradient"
              >
                {t("hero.get_started")} <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 rounded-2xl bg-white/10 border border-white/20 text-white font-bold text-lg hover:bg-white/20 transition-all flex items-center gap-2 backdrop-blur-md"
              >
                {t("login.sign_in")}
              </Link>
              <button
                onClick={() => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#66CC33] to-[#00AACC] text-white font-bold text-lg shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105 transition-all flex items-center gap-2 animate-gradient"
              >
                {t("hero.download_app")} <Download className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Abstract Phone/Device Representation */}
            <GlassCard className="aspect-[4/5] max-w-md mx-auto relative flex items-center justify-center p-8 bg-gradient-to-br from-white/10 to-transparent">
               <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent opacity-50 pointer-events-none" />
               
               <div className="text-center space-y-6 relative z-10">
                  <div className="w-24 h-24 mx-auto bg-white rounded-2xl flex items-center justify-center shadow-2xl">
                    <div className="w-20 h-20 bg-black rounded-xl flex items-center justify-center">
                        <div className="w-16 h-16 bg-white p-1">
                             {/* QR Code Mock */}
                             <div className="w-full h-full bg-black pattern-grid-lg" style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '4px 4px' }}></div>
                        </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="h-4 w-32 bg-white/20 rounded-full mx-auto animate-pulse" />
                    <div className="h-8 w-48 bg-white/30 rounded-full mx-auto" />
                  </div>

                  <div className="p-4 rounded-xl bg-[#66CC33]/20 border border-[#66CC33]/30 backdrop-blur-md">
                    <p className="text-[#96e6a1] font-mono font-bold">{t("hero.payment_received")}</p>
                    <p className="text-3xl font-bold text-white">LKR 150.00</p>
                  </div>
               </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{t("features.title")}</h2>
            <p className="text-white/60 max-w-2xl mx-auto">{t("features.subtitle")}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8 text-[#00c6ff]" />,
                title: t("features.instant_alerts.title"),
                desc: t("features.instant_alerts.desc")
              },
              {
                icon: <ShieldCheck className="w-8 h-8 text-[#66CC33]" />,
                title: t("features.secure_transactions.title"),
                desc: t("features.secure_transactions.desc")
              },
              {
                icon: <Smartphone className="w-8 h-8 text-[#0055FF]" />,
                title: t("features.easy_management.title"),
                desc: t("features.easy_management.desc")
              }
            ].map((feature, i) => (
              <GlassCard key={i} hoverEffect className="p-8">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <GlassCard className="p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#0055FF]/20 to-[#66CC33]/20 z-0" />
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-6">{t("download.title")}</h2>
              <p className="text-white/70 mb-10 max-w-xl mx-auto">
                {t("download.subtitle")}
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-white text-black font-bold hover:bg-gray-100 transition-colors">
                  <Smartphone className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-xs opacity-70">{t("download.download_on")}</div>
                    <div className="text-sm">{t("download.app_store")}</div>
                  </div>
                </button>
                <button className="flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-transparent border border-white/30 text-white font-bold hover:bg-white/10 transition-colors">
                  <Smartphone className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-xs opacity-70">{t("download.get_it_on")}</div>
                    <div className="text-sm">{t("download.google_play")}</div>
                  </div>
                </button>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-white/40 text-sm border-t border-white/5">
        <p>{t("footer.rights")}</p>
      </footer>
    </div>
  );
}
