import React from "react";
import { Music, Radio, Disc, ArrowRight, ShieldCheck } from "lucide-react";

const InstagramIcon: React.FC<{ className?: string }> = ({ className = "size-3.5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
  </svg>
);
import { soundManager } from "../../utils/sound";

interface OverviewPanelProps {
  onGoToServices: () => void;
  onGoToBeats: () => void;
}

export const OverviewPanel: React.FC<OverviewPanelProps> = ({ onGoToServices, onGoToBeats }) => {
  return (
    <div className="w-full flex flex-col items-center text-center max-w-3xl mx-auto py-2 sm:py-4">
      {/* 3D Holographic Core Emblem (click = signature 808) */}
      <button
        type="button"
        aria-label="S1diss — παίξε το signature 808"
        onClick={() => soundManager.play808Hit()}
        className="relative mb-6 group cursor-pointer rounded-full bg-transparent border-0 p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2be59a]/60"
      >
        {/* Glow Halo */}
        <span className="absolute -inset-4 rounded-full bg-[#2be59a]/30 blur-2xl group-hover:bg-[#2be59a]/50 transition-all duration-500 animate-pulse" />

        {/* Floating Ring Orbits */}
        <span
          className="absolute -inset-3 rounded-full border border-[#2be59a]/30 animate-spin"
          style={{ animationDuration: "14s" }}
        />
        <span
          className="absolute -inset-6 rounded-full border border-dashed border-[#2be59a]/20 animate-spin"
          style={{ animationDuration: "24s", animationDirection: "reverse" }}
        />

        {/* Core Glass Badge */}
        <span className="glass-card relative size-28 sm:size-32 rounded-full flex flex-col items-center justify-center border-2 border-[#2be59a]/60 shadow-[0_0_35px_rgba(43,229,154,0.4)] bg-[#13161c]/80 backdrop-blur-xl group-hover:scale-105 transition-transform duration-300">
          <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#2be59a] text-glow select-none">
            S1
          </span>
        </span>
      </button>

      {/* Main Title & Subtitle */}
      <div className="space-y-2">
        <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white">
          S1diss
        </h1>

        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-[#2be59a] font-mono">
          Music Producer
        </p>

        {/* Exact Bio */}
        <p className="max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-neutral-300 pt-2 font-normal">
          Beats, mixing &amp; mastering.
        </p>
      </div>

      {/* Original Main Streaming Actions */}
      <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
        {/* Spotify Button */}
        <a
          href="https://open.spotify.com/artist/0kEr1Y5oPvtNtz9L4DLSBC"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => soundManager.playUiClick()}
          className="glass-card group flex items-center justify-center gap-3 rounded-2xl px-5 py-3.5 text-sm font-semibold tracking-wide text-white border border-[#2be59a]/30 hover:border-[#2be59a] hover:bg-[#2be59a]/10 hover:shadow-[0_0_25px_rgba(43,229,154,0.35)] transition-all"
        >
          <Music className="size-4 text-[#2be59a] group-hover:scale-110 transition-transform" />
          <span>Listen on Spotify</span>
        </a>

        {/* Apple Music Button */}
        <a
          href="https://music.apple.com/gr/artist/s1diss/6785485694?l=el"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => soundManager.playUiClick()}
          className="glass-card group flex items-center justify-center gap-3 rounded-2xl px-5 py-3.5 text-sm font-semibold tracking-wide text-white border border-[#f43f9e]/30 hover:border-[#f43f9e] hover:bg-[#f43f9e]/10 hover:shadow-[0_0_25px_rgba(244,63,158,0.35)] transition-all"
        >
          <Radio className="size-4 text-[#f43f9e] group-hover:scale-110 transition-transform" />
          <span>Listen on Apple Music</span>
        </a>
      </div>

      {/* Futuristic Specs HUD Modules */}
      <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mt-6">
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/8 text-left hover:border-[#2be59a]/40 transition-colors">
          <span className="text-[10px] font-mono uppercase text-neutral-400 block">Loudness</span>
          <span className="text-xs font-bold text-white font-display">Radio &amp; Club Ready</span>
        </div>
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/8 text-left hover:border-[#2be59a]/40 transition-colors">
          <span className="text-[10px] font-mono uppercase text-neutral-400 block">
            Availability
          </span>
          <span className="text-xs font-bold text-[#2be59a] font-display flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-[#2be59a]" /> Open Studio
          </span>
        </div>
      </div>

      {/* Fast Traversal CTAs */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-6 text-xs font-medium">
        <button
          type="button"
          onClick={() => {
            soundManager.playTransitionWhoosh();
            onGoToBeats();
          }}
          className="flex items-center gap-1.5 text-neutral-300 hover:text-[#2be59a] transition-colors py-1 px-3 rounded-lg hover:bg-white/5"
        >
          <Disc className="size-3.5 text-[#2be59a]" />
          <span>Explore Beat Lab</span>
          <ArrowRight className="size-3" />
        </button>

        <span className="text-neutral-600">·</span>

        <button
          type="button"
          onClick={() => {
            soundManager.playTransitionWhoosh();
            onGoToServices();
          }}
          className="flex items-center gap-1.5 text-neutral-300 hover:text-[#2be59a] transition-colors py-1 px-3 rounded-lg hover:bg-white/5"
        >
          <ShieldCheck className="size-3.5 text-[#2be59a]" />
          <span>Studio Rates &amp; Services</span>
          <ArrowRight className="size-3" />
        </button>

        <span className="text-neutral-600">·</span>

        <a
          href="https://www.instagram.com/s1diss.x?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-neutral-300 hover:text-[#f43f9e] transition-colors py-1 px-3 rounded-lg hover:bg-white/5"
        >
          <InstagramIcon className="size-3.5 text-[#f43f9e]" />
          <span>@s1diss.x</span>
        </a>
      </div>
    </div>
  );
};
