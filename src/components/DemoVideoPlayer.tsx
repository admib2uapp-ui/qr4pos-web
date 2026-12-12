import { SITE_CONFIG } from "@/lib/constants";
import { CheckCircle2, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const DEMO_DURATION_SEC = 30;

export function DemoVideoPlayer() {
  const { t } = useTranslation();
  const [videoMissing, setVideoMissing] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastSpokenCycleRef = useRef(-1);

  useEffect(() => {
    if (!videoMissing) return;
    const timer = setInterval(() => {
      setElapsed((prev) => (prev + 1) % DEMO_DURATION_SEC);
    }, 1000);
    return () => clearInterval(timer);
  }, [videoMissing]);

  const speakSoundboxAlert = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance("Payment received, 150 rupees");
      utterance.rate = 0.95;
      utterance.pitch = 1.05;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore speech synthesis errors on unsupported browsers
    }
  };

  useEffect(() => {
    if (!videoMissing || isMuted) return;
    const phase = Math.floor(elapsed / 10);
    if (phase === 2 && lastSpokenCycleRef.current !== 2) {
      lastSpokenCycleRef.current = 2;
      speakSoundboxAlert();
    } else if (phase !== 2) {
      lastSpokenCycleRef.current = phase;
    }
  }, [elapsed, isMuted, videoMissing]);

  const toggleMute = () => {
    if (!videoMissing && videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
      return;
    }
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      speakSoundboxAlert();
    }
  };

  const replayDemo = () => {
    if (!videoMissing && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      return;
    }
    setElapsed(0);
    lastSpokenCycleRef.current = -1;
  };

  const stepIndex = elapsed < 10 ? 0 : elapsed < 20 ? 1 : 2;
  const progressPct = ((elapsed + 1) / DEMO_DURATION_SEC) * 100;

  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/20 bg-[#001d36]/90 shadow-2xl backdrop-blur-xl">
      {/* Top status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-black/30 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#66CC33] animate-pulse" />
          <span className="text-xs font-semibold text-white/90">{t("hero.demo_badge")}</span>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/95 shadow-sm">
            <img src="/lankaqr.png" alt="LankaQR" className="h-3 w-auto object-contain" />
            <span className="text-[10px] font-extrabold text-[#002b4d]">People&apos;s Bank Live</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleMute}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-medium text-white transition-colors"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#96e6a1]" />}
            <span>{isMuted ? t("hero.demo_unmute") : "Sound On"}</span>
          </button>
          <button
            type="button"
            onClick={replayDemo}
            aria-label={t("hero.demo_replay")}
            className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {!videoMissing ? (
        <div className="p-3.5 sm:p-4 space-y-2.5">
          <div className="rounded-xl overflow-hidden bg-black border border-white/15">
            <video
              ref={videoRef}
              src={SITE_CONFIG.demoVideoUrl}
              poster="/image.jpeg"
              autoPlay
              muted
              loop
              playsInline
              onError={() => setVideoMissing(true)}
              className="w-full max-h-[240px] object-contain block mx-auto"
            />
          </div>
          <div className="p-2.5 rounded-xl bg-[#66CC33]/15 border border-[#66CC33]/40 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-[#96e6a1] font-bold">{t("hero.demo_soundbox_voice")}</p>
              <p className="text-lg font-extrabold text-white font-mono">LKR 150.00</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#66CC33]/20 text-[#96e6a1] text-xs font-bold">
              {isMuted ? t("hero.demo_mute") : "LIVE"}
            </span>
          </div>
        </div>
      ) : (
        /* Clean compact stacked layout: full uncropped image + soundbox card + 30s timeline fit above the fold */
        <div className="p-3.5 sm:p-4 space-y-2.5">
          <div className="rounded-xl overflow-hidden shadow-xl border border-white/15 bg-white">
            <img
              src="/image.jpeg"
              alt="QR4POS Soundbox and LankaQR stand"
              className="w-full max-h-[215px] xl:max-h-[250px] object-contain block mx-auto"
            />
          </div>

          {/* Soundbox voice alert card cleanly below the image (no overlap) */}
          <div className="rounded-xl p-2.5 sm:p-3 bg-[#66CC33]/15 border border-[#66CC33]/40 backdrop-blur-md flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  stepIndex === 2
                    ? "bg-[#66CC33] text-[#001a10]"
                    : "bg-[#00BBEE]/20 text-[#00ddff]"
                }`}
              >
                {stepIndex === 2 ? <Volume2 className="w-4 h-4 animate-bounce" /> : <Play className="w-4 h-4" />}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#96e6a1] truncate">
                  {t("hero.demo_soundbox_voice")}
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-white font-mono leading-tight">
                  LKR 150.00
                </p>
              </div>
            </div>
            <CheckCircle2
              className={`w-5 h-5 shrink-0 transition-opacity ${
                stepIndex === 2 ? "text-[#66CC33] opacity-100" : "text-white/30 opacity-60"
              }`}
            />
          </div>

          {/* 3-phase 30s timeline */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-white/60 font-mono">
              <span>00:{String(elapsed).padStart(2, "0")} / 00:30</span>
              <span>{stepIndex === 0 ? "SCAN" : stepIndex === 1 ? "BANK API" : "VOICE ALERT"}</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#00BBEE] to-[#66CC33] transition-all duration-700"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-1.5 pt-0.5">
              {[t("hero.demo_step1"), t("hero.demo_step2"), t("hero.demo_step3")].map((label, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setElapsed(idx * 10)}
                  className={`text-left p-1.5 rounded-lg border text-[10px] leading-tight transition-all ${
                    stepIndex === idx
                      ? "bg-[#66CC33]/15 border-[#66CC33]/50 text-white font-semibold"
                      : "bg-white/5 border-white/10 text-white/55 hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
