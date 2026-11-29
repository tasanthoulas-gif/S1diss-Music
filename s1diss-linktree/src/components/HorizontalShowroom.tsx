import React, { useState, useEffect, useRef, useCallback } from "react";
import { OverviewPanel } from "./panels/OverviewPanel";
import { BeatLabPanel } from "./panels/BeatLabPanel";
import { ServicesPanel } from "./panels/ServicesPanel";
import { ContactPanel } from "./panels/ContactPanel";
import { CompliancePanel } from "./panels/CompliancePanel";
import { soundManager } from "../utils/sound";
import { attachCursorTracker } from "../utils/cursor";
import { useCookieConsent } from "./cookie-consent";

interface HorizontalShowroomProps {
  currentSlide: number;
  totalSlides: number;
  onSlideChange: (index: number) => void;
}

const SWIPE_THRESHOLD = 48;
const DRAG_THRESHOLD = 80;
const WHEEL_BURST_GAP = 180; // ms without wheel events = new gesture
const WHEEL_TRIGGER = 60; // accumulated delta needed inside one gesture
const WHEEL_COOLDOWN = 500; // min time between two slide changes
const DRAG_EXCLUDE =
  'button, a, input, textarea, select, iframe, [data-interactive="true"], [data-scrollable="true"]';

export const HorizontalShowroom: React.FC<HorizontalShowroomProps> = ({
  currentSlide,
  totalSlides,
  onSlideChange,
}) => {
  const [inquiry, setInquiry] = useState({ subject: "Recording Session", nonce: 0 });
  const { settingsOpen } = useCookieConsent();

  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef(currentSlide);
  const settingsOpenRef = useRef(settingsOpen);
  slideRef.current = currentSlide;
  settingsOpenRef.current = settingsOpen;

  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const drag = useRef({ active: false, startX: 0, delta: 0 });
  const wheel = useRef({ lastEvent: 0, acc: 0, fired: false, lastTrigger: 0 });

  const goToSlide = useCallback(
    (index: number) => {
      const target = Math.max(0, Math.min(totalSlides - 1, index));
      if (target !== slideRef.current) {
        soundManager.playTransitionWhoosh();
        onSlideChange(target);
      }
    },
    [totalSlides, onSlideChange],
  );

  // Mouse → CSS variables on this container. Drives the 3D tilt and the
  // specular highlight without a single React re-render.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    return attachCursorTracker(el);
  }, []);

  // Keyboard: ← → PageUp/PageDown Home/End and 1-5 jump straight to a panel
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (settingsOpenRef.current || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
          e.preventDefault();
          goToSlide(slideRef.current + 1);
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          goToSlide(slideRef.current - 1);
          break;
        case "Home":
          e.preventDefault();
          goToSlide(0);
          break;
        case "End":
          e.preventDefault();
          goToSlide(totalSlides - 1);
          break;
        default: {
          if (/^[1-9]$/.test(e.key)) {
            const target = Number(e.key) - 1;
            if (target >= 0 && target < totalSlides) {
              e.preventDefault();
              goToSlide(target);
            }
          }
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goToSlide, totalSlides]);

  // Wheel / trackpad. Vertical scrolling is respected first (inner cards, then
  // the page); a slide changes only when scrolling past an edge, or on a
  // horizontal trackpad gesture. Inertia tails are ignored.
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (settingsOpenRef.current) return;
      const now = Date.now();
      const w = wheel.current;
      if (now - w.lastEvent > WHEEL_BURST_GAP) {
        w.acc = 0;
        w.fired = false;
      }
      w.lastEvent = now;
      if (w.fired) return;

      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = horizontal ? e.deltaX : e.deltaY;

      if (!horizontal) {
        const target = e.target as HTMLElement | null;
        const inner = target?.closest?.('[data-scrollable="true"]') as HTMLElement | null;
        if (inner && inner.scrollHeight - inner.clientHeight > 2) {
          const canGoDown = inner.scrollTop + inner.clientHeight < inner.scrollHeight - 2;
          const canGoUp = inner.scrollTop > 2;
          if ((delta > 0 && canGoDown) || (delta < 0 && canGoUp)) return;
        }
        const doc = document.documentElement;
        if (doc.scrollHeight - window.innerHeight > 4) {
          const atTop = window.scrollY <= 2;
          const atBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - 2;
          if ((delta > 0 && !atBottom) || (delta < 0 && !atTop)) return;
        }
      }

      w.acc += delta;
      if (Math.abs(w.acc) < WHEEL_TRIGGER) return;
      w.fired = true;
      if (now - w.lastTrigger < WHEEL_COOLDOWN) return;
      w.lastTrigger = now;
      goToSlide(slideRef.current + (w.acc > 0 ? 1 : -1));
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [goToSlide]);

  // Mouse drag on empty panel areas. Window-level so releasing outside the
  // page (or losing focus) always ends the drag.
  useEffect(() => {
    const applyDrag = (active: boolean, px: number) => {
      const el = stageRef.current;
      if (!el) return;
      if (active) el.setAttribute("data-dragging", "1");
      else el.removeAttribute("data-dragging");
      el.style.setProperty("--drag-x", `${px.toFixed(1)}px`);
    };
    const onMove = (e: MouseEvent) => {
      const d = drag.current;
      if (!d.active) return;
      d.delta = e.clientX - d.startX;
      applyDrag(true, d.delta * 0.25);
    };
    const onUp = () => {
      const d = drag.current;
      if (!d.active) return;
      d.active = false;
      applyDrag(false, 0);
      if (Math.abs(d.delta) > DRAG_THRESHOLD) {
        goToSlide(slideRef.current + (d.delta < 0 ? 1 : -1));
      }
      d.delta = 0;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("blur", onUp);
    document.addEventListener("mouseleave", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("blur", onUp);
      document.removeEventListener("mouseleave", onUp);
    };
  }, [goToSlide]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest(DRAG_EXCLUDE)) return;
    drag.current = { active: true, startX: e.clientX, delta: 0 };
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (t) touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;
    const dx = start.x - t.clientX;
    const dy = start.y - t.clientY;
    // Horizontal swipe only – vertical gestures keep scrolling the page naturally
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.2) {
      goToSlide(slideRef.current + (dx > 0 ? 1 : -1));
    }
  };

  const panels = [
    {
      id: "overview",
      component: (
        <OverviewPanel onGoToServices={() => goToSlide(2)} onGoToBeats={() => goToSlide(1)} />
      ),
    },
    { id: "beats", component: <BeatLabPanel /> },
    {
      id: "services",
      component: (
        <ServicesPanel
          onSelectInquiry={(title) => {
            setInquiry((prev) => ({ subject: title, nonce: prev.nonce + 1 }));
            goToSlide(3);
          }}
        />
      ),
    },
    {
      id: "contact",
      component: <ContactPanel selectedSubject={inquiry.subject} selectionKey={inquiry.nonce} />,
    },
    { id: "compliance", component: <CompliancePanel /> },
  ];

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
      className="perspective-showroom relative w-full min-h-[calc(100vh-140px)] flex items-center justify-center overflow-visible px-2 sm:px-6 py-6"
    >
      <div className="relative w-full max-w-6xl mx-auto preserve-3d">
        {panels.map((panel, idx) => {
          const offset = idx - currentSlide;
          const isActive = offset === 0;
          const distance = Math.abs(offset);

          let transform: string;
          let opacity: number;
          let visibility: "visible" | "hidden" = "visible";
          let zIndex: number;

          if (isActive) {
            transform = "translateX(var(--drag-x, 0px)) translateZ(0px) scale(1)";
            opacity = 1;
            zIndex = 30;
          } else {
            const dir = offset < 0 ? -1 : 1;
            const xPercent = dir * (105 + (distance - 1) * 35);
            const zDistance = -140 - (distance - 1) * 80;
            const yRotate = -dir * (16 + (distance - 1) * 4);
            const scale = 0.88 - (distance - 1) * 0.08;
            transform = `translateX(${xPercent}%) translateZ(${zDistance}px) rotateY(${yRotate}deg) scale(${scale})`;
            opacity = distance === 1 ? 0.35 : 0.05;
            visibility = distance >= 2 ? "hidden" : "visible";
            zIndex = 20 - distance;
          }

          return (
            <div
              key={panel.id}
              ref={isActive ? stageRef : undefined}
              inert={!isActive}
              aria-hidden={!isActive}
              className={`showroom-slide ${
                isActive ? "relative" : "absolute top-0 left-0 right-0"
              } w-full max-w-5xl mx-auto`}
              style={{
                transform,
                opacity,
                visibility,
                zIndex,
                pointerEvents: isActive ? "auto" : "none",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Tilt group: chassis + real edge faces move together */}
              <div className="showroom-tilt relative w-full">
                {/* Signature light reacting on the panel (halo behind it) */}
                <div
                  className="absolute inset-0 rounded-[1.5rem] pointer-events-none"
                  style={{ transform: "translateZ(-40px)" }}
                  aria-hidden="true"
                >
                  <div
                    className="ambient-layer absolute inset-0 rounded-[1.5rem]"
                    style={{ boxShadow: "0 0 140px 30px rgba(43,229,154,0.28)" }}
                  />
                </div>

                {/* Physical edge faces (26px thick slab) */}
                <div className="panel-face panel-face-left" aria-hidden="true" />
                <div className="panel-face panel-face-right" aria-hidden="true" />
                <div className="panel-face panel-face-bottom" aria-hidden="true" />
                <div className="panel-face panel-face-top" aria-hidden="true" />

                {/* Under-edge light strip */}
                <div className="panel-underglow" aria-hidden="true" />

                {/* Front chassis */}
                <div className="panel-3d-chassis relative w-full p-4 sm:p-7 md:p-9 overflow-hidden">
                  <div className="specular" aria-hidden="true" />

                  {/* Top rim specular line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2be59a]/60 to-transparent pointer-events-none"
                    style={{ opacity: isActive ? 0.85 : 0.2 }}
                  />

                  {/* Animated reflection sweep */}
                  {isActive && <div className="light-sweep absolute inset-0" aria-hidden="true" />}

                  {/* HUD accents */}
                  <div className="absolute top-3 left-4 text-[9px] font-mono text-[#2be59a]/60 flex items-center gap-1.5 select-none pointer-events-none">
                    <span className="size-1 rounded-full bg-[#2be59a]" />
                    <span>S1 // SEC_0{idx + 1}</span>
                  </div>
                  <div className="absolute top-3 right-4 text-[9px] font-mono text-neutral-500 uppercase select-none pointer-events-none">
                    3D PLATFORM
                  </div>

                  <div className="relative z-10 mt-3">{panel.component}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
