import React from "react";
import { Music, Settings, ShieldAlert, ExternalLink } from "lucide-react";
import { useCookieConsent } from "../cookie-consent";
import { soundManager } from "../../utils/sound";

export const BeatLabPanel: React.FC = () => {
  const { hasExternalContentConsent, openSettings, acceptAll } = useCookieConsent();

  return (
    <div className="w-full max-w-5xl mx-auto py-1">
      {/* Main Full-Slide Player Container spanning top to bottom */}
      <div
        data-interactive="true"
        className="w-full rounded-2xl border border-white/12 bg-[#0c0e12]/95 backdrop-blur-2xl overflow-hidden shadow-2xl relative"
        style={{
          boxShadow: "0 20px 50px -10px rgba(0,0,0,0.85), 0 0 30px -10px rgba(43,229,154,0.2)",
        }}
      >
        {/* Top Player HUD Bar */}
        <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-2.5">
            <div className="size-2.5 rounded-full bg-[#2be59a] animate-pulse" />
            <Music className="size-4 text-[#2be59a]" />
            <span className="text-xs font-bold text-white font-display tracking-wide">
              Spotify Player · S1diss
            </span>
          </div>

          <a
            href="https://open.spotify.com/artist/0kEr1Y5oPvtNtz9L4DLSBC"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playUiClick()}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#2be59a]/15 hover:bg-[#2be59a]/25 border border-[#2be59a]/40 text-xs font-bold text-[#2be59a] transition-all"
          >
            <span>Open in App</span>
            <ExternalLink className="size-3" />
          </a>
        </div>

        {/* Embedded Iframe filling the slide top-to-bottom */}
        <div className="p-2 sm:p-4 w-full min-h-[460px] sm:min-h-[520px] flex flex-col justify-center bg-black/40">
          {hasExternalContentConsent ? (
            <iframe
              title="S1diss on Spotify"
              src="https://open.spotify.com/embed/artist/0kEr1Y5oPvtNtz9L4DLSBC?utm_source=generator"
              width="100%"
              height="480"
              style={{
                borderRadius: "16px",
                border: "none",
                minHeight: "480px",
                width: "100%",
                display: "block",
              }}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          ) : (
            <div className="text-center py-16 px-4 flex flex-col items-center justify-center space-y-4 my-auto">
              <div className="size-16 rounded-2xl bg-[#2be59a]/10 border border-[#2be59a]/30 flex items-center justify-center text-[#2be59a] shadow-lg shadow-[#2be59a]/15">
                <ShieldAlert className="size-8" />
              </div>

              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  Το Spotify player είναι απενεργοποιημένο
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed mt-1">
                  Ενεργοποιήστε το «Εξωτερικό περιεχόμενο» για να φορτώσει το player από το Spotify.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playUiClick();
                    acceptAll();
                  }}
                  className="btn-3d px-6 py-2.5 rounded-xl text-xs font-bold bg-[#2be59a] text-[#0a0b0d] hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-[#2be59a]/25"
                >
                  Ενεργοποίηση &amp; Φόρτωση Player
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playUiClick();
                    openSettings();
                  }}
                  className="btn-3d flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-neutral-300 bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                >
                  <Settings className="size-3.5" />
                  <span>Ρυθμίσεις Cookies</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
