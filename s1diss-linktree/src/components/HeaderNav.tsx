import React, { useState } from "react";
import { Volume2, VolumeX, Shield, ExternalLink } from "lucide-react";
import { soundManager } from "../utils/sound";
import { useCookieConsent } from "./cookie-consent";

interface HeaderNavProps {
  currentSlide: number;
  totalSlides: number;
  slideTitles: string[];
  onSelectSlide: (index: number) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  currentSlide,
  totalSlides,
  slideTitles,
  onSelectSlide,
}) => {
  const [muted, setMuted] = useState(soundManager.getIsMuted());
  const { openSettings } = useCookieConsent();

  const handleToggleSound = () => {
    const isNowMuted = soundManager.toggleMute();
    setMuted(isNowMuted);
    if (!isNowMuted) soundManager.playUiClick();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 p-2 sm:p-2.5 rounded-2xl bg-[#12141a]/85 backdrop-blur-xl border border-white/10 shadow-2xl">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            soundManager.playUiClick();
            onSelectSlide(0);
          }}
          aria-label="S1diss — πρώτη σελίδα"
          className="flex items-center gap-3 cursor-pointer group shrink-0 rounded-full bg-transparent border-0 p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2be59a]/60"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-[#2be59a]/30 blur-md group-hover:blur-lg transition-all" />
            <div className="relative size-10 rounded-full bg-gradient-to-br from-[#1c222b] to-[#0c0e12] border border-[#2be59a]/50 flex items-center justify-center shadow-lg group-hover:border-[#2be59a] transition-all">
              <span className="font-display font-black text-sm tracking-tighter text-[#2be59a] text-glow">
                S1
              </span>
            </div>
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-extrabold text-base tracking-tight text-white group-hover:text-[#2be59a] transition-colors">
                S1diss
              </span>
              <span className="size-1.5 rounded-full bg-[#2be59a] animate-pulse" />
            </div>
            <p className="text-[9px] uppercase tracking-[0.22em] text-neutral-400 font-mono -mt-0.5">
              Music Producer
            </p>
          </div>
        </button>

        {/* Section pills (desktop) */}
        <nav
          className="hidden md:flex items-center gap-1 bg-[#090b0e]/60 p-1 rounded-xl border border-white/5"
          aria-label="Sections"
        >
          {slideTitles.map((title, idx) => {
            const isActive = currentSlide === idx;
            return (
              <button
                key={idx}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  soundManager.playTransitionWhoosh();
                  onSelectSlide(idx);
                }}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2be59a]/60 ${
                  isActive
                    ? "text-white bg-white/10 border border-[#2be59a]/40 shadow-sm"
                    : "text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                <span
                  className={`size-1.5 rounded-full transition-colors ${isActive ? "bg-[#2be59a] shadow-sm shadow-[#2be59a]" : "bg-neutral-600"}`}
                />
                <span className="font-mono text-[10px] text-neutral-500">0{idx + 1}</span>
                <span>{title}</span>
              </button>
            );
          })}
        </nav>

        {/* Tools */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="md:hidden flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-[#2be59a]"
            aria-live="polite"
          >
            <span>{currentSlide + 1}</span>
            <span className="text-neutral-500">/</span>
            <span className="text-neutral-400">{totalSlides}</span>
          </div>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={muted ? "Ενεργοποίηση ήχων" : "Σίγαση ήχων"}
            title={muted ? "Unmute sound effects" : "Mute sound effects"}
            className={`p-2 rounded-xl transition-all border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2be59a]/60 ${
              muted
                ? "bg-neutral-900 border-white/10 text-neutral-500 hover:text-neutral-300"
                : "bg-[#2be59a]/10 border-[#2be59a]/30 text-[#2be59a] hover:bg-[#2be59a]/20"
            }`}
          >
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playUiClick();
              openSettings();
            }}
            title="Ρυθμίσεις Cookies"
            aria-label="Ρυθμίσεις Cookies"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <Shield className="size-3.5 text-[#2be59a]" />
            <span className="hidden sm:inline font-medium">Cookies</span>
          </button>

          <a
            href="https://www.instagram.com/s1diss.x?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playUiClick()}
            aria-label="Instagram DM"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#2be59a] to-[#25d48c] text-[#090b0e] font-bold text-xs hover:brightness-110 active:scale-95 transition-all shadow-md shadow-[#2be59a]/20"
          >
            <span className="hidden sm:inline">Instagram DM</span>
            <span className="sm:hidden">DM</span>
            <ExternalLink className="size-3" />
          </a>
        </div>
      </div>
    </header>
  );
};
