// Shared normalized cursor position (0..1). Mutated directly by the tracker so that
// neither React nor the Three.js scene need to re-render on every mouse movement.
export const cursorState = { x: 0.5, y: 0.5 };

let rafId: number | null = null;
let lastEvent: MouseEvent | null = null;
let target: HTMLElement | null = null;
let listening = false;

function flush() {
  rafId = null;
  const e = lastEvent;
  if (!e || !target) return;
  cursorState.x = Math.min(1, Math.max(0, e.clientX / window.innerWidth));
  cursorState.y = Math.min(1, Math.max(0, e.clientY / window.innerHeight));
  target.style.setProperty("--cursor-x", cursorState.x.toFixed(4));
  target.style.setProperty("--cursor-y", cursorState.y.toFixed(4));
}

function onMouseMove(e: MouseEvent) {
  lastEvent = e;
  if (rafId === null) rafId = requestAnimationFrame(flush);
}

/**
 * Starts tracking the mouse and exposes the position as CSS variables
 * (--cursor-x / --cursor-y) on the given element. Returns a cleanup function.
 */
export function attachCursorTracker(el: HTMLElement): () => void {
  target = el;
  if (!listening) {
    listening = true;
    window.addEventListener("mousemove", onMouseMove, { passive: true });
  }
  return () => {
    window.removeEventListener("mousemove", onMouseMove);
    listening = false;
    target = null;
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
  };
}
