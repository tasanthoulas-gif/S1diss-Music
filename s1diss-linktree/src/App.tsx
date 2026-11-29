import { useState, useEffect, useRef, useCallback } from "react";
import { ShowroomCanvas } from "./components/ShowroomCanvas";
import { SignatureAmbientLight } from "./components/SignatureAmbientLight";
import { HeaderNav } from "./components/HeaderNav";
import { ShowroomController } from "./components/ShowroomController";
import { HorizontalShowroom } from "./components/HorizontalShowroom";

const SLIDE_TITLES = ["Identity", "Beat Lab", "Services", "Contact DM", "Cookie Policy"];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const mounted = useRef(false);

  // Panels can be taller than the viewport (mobile / Spotify / policy):
  // every time the active panel changes, start again from its top.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentSlide]);

  const selectSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SLIDE_TITLES.length - 1, index));
    setCurrentSlide((prev) => (prev === clamped ? prev : clamped));
  }, []);

  const handlePrev = () => setCurrentSlide((p) => Math.max(0, p - 1));
  const handleNext = () => setCurrentSlide((p) => Math.min(SLIDE_TITLES.length - 1, p + 1));

  return (
    <div className="relative min-h-screen w-full bg-[#0b0c0f] text-[#f4f4f7] overflow-x-hidden flex flex-col justify-between selection:bg-[#2be59a] selection:text-[#0b0c0f]">
      {/* 1. Three.js background showroom (grid, particles, cursor light) */}
      <ShowroomCanvas />

      {/* 2. Signature 5-second environmental light */}
      <SignatureAmbientLight />

      {/* 3. Top HUD navigation */}
      <HeaderNav
        currentSlide={currentSlide}
        totalSlides={SLIDE_TITLES.length}
        slideTitles={SLIDE_TITLES}
        onSelectSlide={selectSlide}
      />

      {/* 4. Center 3D horizontal panels */}
      <main className="relative z-10 w-full flex-1 flex items-center justify-center pt-20 sm:pt-24 pb-24 sm:pb-28">
        <HorizontalShowroom
          currentSlide={currentSlide}
          totalSlides={SLIDE_TITLES.length}
          onSlideChange={selectSlide}
        />
      </main>

      {/* 5. Bottom navigation dock */}
      <ShowroomController
        currentSlide={currentSlide}
        totalSlides={SLIDE_TITLES.length}
        slideTitles={SLIDE_TITLES}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelectSlide={selectSlide}
      />
    </div>
  );
}
