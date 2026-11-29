import React from "react";
import { ChevronLeft, ChevronRight, Compass } from "lucide-react";
import { soundManager } from "../utils/sound";

interface ShowroomControllerProps {
  currentSlide: number;
  totalSlides: number;
  slideTitles: string[];
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (idx: number) => void;
}

export const ShowroomController: React.FC<ShowroomControllerProps> = ({
  currentSlide,
  totalSlides,
  slideTitles,
  onPrev,
  onNext,
  onSelectSlide,
}) => {
  return (
    <div className="fixed bottom-3 sm:bottom-6 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-3 p-2 sm:p-3 rounded-2xl bg-[#101217]/85 backdrop-blur-2xl border border-white/10 shadow-2xl pointer-events-auto">
        {/* Previous Button */}
        <button
          type="button"
          onClick={() => {
            soundManager.playTransitionWhoosh();
            onPrev();
          }}
          disabled={currentSlide === 0}
          aria-label="Previous Section"
          className={`btn-3d flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-bold transition-all border ${
            currentSlide === 0
              ? "opacity-35 cursor-not-allowed bg-white/5 border-white/5 text-neutral-500"
              : "bg-white/10 border-white/15 text-white hover:bg-white/20 active:scale-95 text-[#2be59a]"
          }`}
        >
          <ChevronLeft className="size-4" />
          <span className="hidden sm:inline">PREV</span>
          <span className="hidden lg:inline text-[9px] font-mono opacity-50 ml-1">←</span>
        </button>

        {/* Center Progress & Navigation Dots */}
        <div className="flex flex-col items-center gap-1.5 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#2be59a] flex items-center gap-1">
              <Compass className="size-3 animate-spin" style={{ animationDuration: "10s" }} />
              <span>
                PANEL {currentSlide + 1} OF {totalSlides}
              </span>
            </span>
            <span className="hidden sm:inline text-neutral-500 text-[10px]">·</span>
            <span className="hidden sm:inline text-xs font-semibold text-neutral-200 truncate max-w-[200px]">
              {slideTitles[currentSlide]}
            </span>
          </div>

          {/* Dots Bar */}
          <div className="flex items-center gap-2">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  soundManager.playTransitionWhoosh();
                  onSelectSlide(idx);
                }}
                aria-label={`Jump to panel ${idx + 1}`}
                className={`group relative py-1 focus:outline-none`}
              >
                <div
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === idx
                      ? "w-8 bg-[#2be59a] shadow-sm shadow-[#2be59a]"
                      : "w-2 bg-white/20 group-hover:bg-white/40 group-hover:w-3"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={() => {
            soundManager.playTransitionWhoosh();
            onNext();
          }}
          disabled={currentSlide === totalSlides - 1}
          aria-label="Next Section"
          className={`btn-3d flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-bold transition-all border ${
            currentSlide === totalSlides - 1
              ? "opacity-35 cursor-not-allowed bg-white/5 border-white/5 text-neutral-500"
              : "bg-white/10 border-white/15 text-white hover:bg-white/20 active:scale-95 text-[#2be59a]"
          }`}
        >
          <span className="hidden lg:inline text-[9px] font-mono opacity-50 mr-1">→</span>
          <span className="hidden sm:inline">NEXT</span>
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
};
