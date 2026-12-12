import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { GlassCard } from "@/components/GlassCard";
import { Logo } from "@/components/Logo";
import { BUSINESS_TYPES, getWhatsAppDemoUrl } from "@/lib/constants";
import { getStoredUtm } from "@/lib/utm";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  ChevronDown,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";

type SignupStep = 1 | 2 | 3 | "done";

function normalizeSriLankaPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("94") && digits.length >= 11) return `+${digits}`;
  if (digits.startsWith("0") && digits.length >= 10) return `+94${digits.slice(1)}`;
  if (digits.length === 9) return `+94${digits}`;
  return raw.trim();
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { signIn, signUp, user, loading: authLoading } = useAuth();

  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sign-in fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Slimmed-down P0 Signup fields: WhatsApp Number -> OTP -> Password (+ Business Type, optional Company & Email)
  const [signupStep, setSignupStep] = useState<SignupStep>(1);
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [businessType, setBusinessType] = useState("retail");
  const [showOptional, setShowOptional] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [optionalEmail, setOptionalEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [isDemoOtpMode, setIsDemoOtpMode] = useState(false);
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || "/dashboard";

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (location.pathname === "/signup" || params.get("mode") === "signup") {
      setIsSignUp(true);
    }
  }, [location]);

  useEffect(() => {
    if (user && !authLoading) {
      navigate(from, { replace: true });
    }
  }, [user, authLoading, navigate, from]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { error } = await signIn(email, password);
      if (error) {
        setError(error.message);
      }
    } catch {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanedDigits = whatsappNumber.replace(/\D/g, "");
    if (cleanedDigits.length < 9) {
      setError("Please enter a valid Sri Lankan WhatsApp number (e.g. 077 123 4567).");
      return;
    }

    setLoading(true);
    const e164Phone = normalizeSriLankaPhone(whatsappNumber);

    try {
      if (supabase) {
        const { error: otpError } = await supabase.auth.signInWithOtp({
          phone: e164Phone,
          options: {
            data: {
              whatsapp_number: e164Phone,
              business_type: businessType,
              company_name: companyName || null,
              optional_email: optionalEmail || null,
              utm: getStoredUtm(),
            },
          },
        });
        if (otpError) {
          // If SMS/WhatsApp OTP provider isn't enabled in Supabase yet, switch cleanly to test verification mode
          setIsDemoOtpMode(true);
        } else {
          setIsDemoOtpMode(false);
        }
      } else {
        setIsDemoOtpMode(true);
      }
      setSignupStep(2);
    } catch {
      setIsDemoOtpMode(true);
      setSignupStep(2);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (otpCode.trim().length !== 6) {
      setError("Please enter the 6-digit OTP code.");
      return;
    }

    if (isDemoOtpMode) {
      if (otpCode.trim() !== "123456") {
        setError("Invalid test OTP. Enter 123456 or message us on WhatsApp.");
        return;
      }
      setSignupStep(3);
      return;
    }

    setLoading(true);
    try {
      const e164Phone = normalizeSriLankaPhone(whatsappNumber);
      const { error: verifyErr } = await supabase.auth.verifyOtp({
        phone: e164Phone,
        token: otpCode.trim(),
        type: "sms",
      });
      if (verifyErr) {
        setError(verifyErr.message);
      } else {
        setSignupStep(3);
      }
    } catch {
      setError("Could not verify OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFinishSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (signupPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (signupPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const e164Phone = normalizeSriLankaPhone(whatsappNumber);

    try {
      if (supabase && !isDemoOtpMode) {
        const { error: updateErr } = await supabase.auth.updateUser({
          password: signupPassword,
          data: {
            whatsapp_number: e164Phone,
            business_type: businessType,
            company_name: companyName || null,
            optional_email: optionalEmail || null,
            utm: getStoredUtm(),
          },
        });
        if (updateErr) {
          setError(updateErr.message);
          setLoading(false);
          return;
        }
      } else if (supabase && optionalEmail.trim()) {
        await signUp(optionalEmail.trim(), signupPassword);
      }

      setSignupStep("done");
    } catch {
      setSignupStep("done");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#001a33] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#001a33] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#0055FF] rounded-full blur-[150px] opacity-20" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#66CC33] rounded-full blur-[150px] opacity-15" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> {t("login.back_home")}
        </Link>

        {/* Don't force long web forms first: Always offer WhatsApp click-to-chat before account creation */}
        <div className="mb-4 p-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-white/85 leading-snug">{t("signup.whatsapp_prefer")}</p>
          <a
            href={getWhatsAppDemoUrl(t("whatsapp.prefill_demo"))}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#001a10] font-extrabold text-xs inline-flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            {t("whatsapp.floating_cta")}
          </a>
        </div>

        <GlassCard className="p-7 md:p-9">
          <div className="text-center mb-6">
            <div className="flex justify-center mb-3">
              <Logo />
            </div>
            <h1 className="text-2xl font-bold text-white mb-1.5">
              {isSignUp ? t("signup.title") : t("login.welcome")}
            </h1>
            <p className="text-white/60 text-xs sm:text-sm">
              {isSignUp ? t("signup.subtitle") : t("login.subtitle")}
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm">{error}</span>
            </div>
          )}

          {!isSignUp ? (
            <form onSubmit={handleSignIn} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-medium text-white/70 uppercase tracking-wider">
                  {t("login.email_label")}
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="email"
                    placeholder={t("login.email_placeholder")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/25 focus:outline-none focus:border-[#00c6ff]/50 focus:bg-white/10 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-white/70 uppercase tracking-wider">
                  {t("login.password_label")}
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/25 focus:outline-none focus:border-[#00c6ff]/50 focus:bg-white/10 transition-all"
                    required
                    minLength={6}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-white/70 cursor-pointer">
                  <input type="checkbox" className="rounded border-white/20 bg-white/10 text-[#00c6ff]" />
                  {t("login.remember_me")}
                </label>
                <a href={getWhatsAppDemoUrl("Hi QR4POS, I need help resetting my merchant password.")} target="_blank" rel="noopener noreferrer" className="text-[#00c6ff] hover:text-[#00c6ff]/80">
                  {t("login.forgot_password")}
                </a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0055FF] to-[#00AACC] text-white font-bold shadow-lg shadow-blue-500/25 hover:scale-[1.01] transition-all disabled:opacity-70 flex items-center justify-center"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  t("login.sign_in")
                )}
              </button>
            </form>
          ) : (
            /* Slimmed-Down 3-Step Signup: WhatsApp Number -> OTP -> Password */
            <div className="space-y-5">
              {signupStep !== "done" && (
                <div className="flex items-center justify-between text-[11px] font-bold text-[#96e6a1] bg-white/5 px-3 py-2 rounded-xl border border-white/10">
                  <span>
                    {signupStep === 1
                      ? t("signup.step1_badge")
                      : signupStep === 2
                        ? t("signup.step2_badge")
                        : t("signup.step3_badge")}
                  </span>
                  <div className="flex gap-1">
                    {[1, 2, 3].map((s) => (
                      <span
                        key={s}
                        className={`h-1.5 w-5 rounded-full ${
                          signupStep >= s ? "bg-[#66CC33]" : "bg-white/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {signupStep === 1 && (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/75 uppercase tracking-wider">
                      {t("signup.whatsapp_label")} *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#25D366]" />
                      <input
                        type="tel"
                        placeholder={t("signup.whatsapp_placeholder")}
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/25 focus:outline-none focus:border-[#66CC33]"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/75 uppercase tracking-wider">
                      {t("signup.business_type_label")} *
                    </label>
                    <select
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full bg-[#00284d] border border-white/15 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-[#66CC33]"
                    >
                      {BUSINESS_TYPES.map((bt) => (
                        <option key={bt.value} value={bt.value} className="bg-[#00284d] text-white">
                          {t(bt.labelKey)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowOptional(!showOptional)}
                    className="text-xs text-[#00ddff] hover:underline inline-flex items-center gap-1"
                  >
                    <span>{t("signup.optional_toggle")}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showOptional ? "rotate-180" : ""}`} />
                  </button>

                  {showOptional && (
                    <div className="space-y-3 pt-1">
                      <div className="space-y-1">
                        <label className="text-xs text-white/65">{t("signup.company_label")}</label>
                        <div className="relative">
                          <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                          <input
                            type="text"
                            placeholder={t("signup.company_placeholder")}
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#00c6ff]/50"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs text-white/65">{t("signup.email_optional_label")}</label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                          <input
                            type="email"
                            placeholder={t("signup.email_optional_placeholder")}
                            value={optionalEmail}
                            onChange={(e) => setOptionalEmail(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#00c6ff]/50"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00BBEE] text-white font-bold shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      t("signup.send_otp")
                    )}
                  </button>
                </form>
              )}

              {signupStep === 2 && (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <p className="text-xs text-white/75">
                    {t("signup.otp_hint")}:{" "}
                    <span className="font-mono font-bold text-white">{normalizeSriLankaPhone(whatsappNumber)}</span>
                  </p>
                  {isDemoOtpMode && (
                    <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-200 text-xs">
                      {t("signup.otp_demo_notice")}
                    </div>
                  )}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/75 uppercase tracking-wider">
                      {t("signup.otp_label")}
                    </label>
                    <div className="relative">
                      <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#96e6a1]" />
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="123456"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                        className="w-full bg-white/5 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-white font-mono tracking-[0.35em] text-lg placeholder:text-white/25 focus:outline-none focus:border-[#66CC33]"
                        required
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-[#66CC33] text-[#001a10] font-extrabold shadow-lg hover:scale-[1.01] transition-all"
                  >
                    {t("signup.verify_otp")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSignupStep(1);
                      setError(null);
                    }}
                    className="w-full text-xs text-white/60 hover:text-white"
                  >
                    {t("signup.change_number")}
                  </button>
                </form>
              )}

              {signupStep === 3 && (
                <form onSubmit={handleFinishSignup} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/75 uppercase tracking-wider">
                      {t("login.password_label")}
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/25 focus:outline-none focus:border-[#66CC33]"
                        required
                        minLength={6}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-white/75 uppercase tracking-wider">
                      {t("login.confirm_password_label")}
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/25 focus:outline-none focus:border-[#66CC33]"
                        required
                        minLength={6}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#66CC33] text-white font-bold shadow-lg"
                  >
                    {t("signup.create_password")}
                  </button>
                </form>
              )}

              {signupStep === "done" && (
                <div className="text-center space-y-4 py-2">
                  <CheckCircle2 className="w-12 h-12 text-[#66CC33] mx-auto" />
                  <h2 className="text-xl font-bold text-white">2-Month Free Trial Request Ready</h2>
                  <p className="text-sm text-white/75">
                    WhatsApp:{" "}
                    <span className="font-mono text-white">{normalizeSriLankaPhone(whatsappNumber)}</span>
                    {companyName ? ` • ${companyName}` : ""}
                  </p>
                  <a
                    href={getWhatsAppDemoUrl(
                      `Hi QR4POS, I completed signup for my 2-month free trial! WhatsApp: ${normalizeSriLankaPhone(
                        whatsappNumber
                      )}, Business Type: ${businessType}${companyName ? `, Shop: ${companyName}` : ""}${
                        optionalEmail ? `, Email: ${optionalEmail}` : ""
                      }. Please activate my People's Bank LankaQR Concierge.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] text-[#001a10] font-extrabold text-sm inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    Activate Soundbox on WhatsApp
                  </a>
                </div>
              )}
            </div>
          )}

          <div className="mt-6 text-center text-sm text-white/60">
            {isSignUp ? t("login.have_account") : t("login.no_account")}{" "}
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setSignupStep(1);
                setError(null);
              }}
              className="text-[#00c6ff] hover:underline font-medium"
            >
              {isSignUp ? t("login.sign_in") : t("login.sign_up")}
            </button>
          </div>
        </GlassCard>
      </div>

      <FloatingWhatsApp />
    </div>
  );
}
