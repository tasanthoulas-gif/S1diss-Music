import React from "react";

/**
 * Signature light source behind the content. All three layers share the exact
 * same 5-second programme (see `signatureAmbientLight` keyframes), so the lamp
 * core, the wide wash and the floor bounce react as one physical light.
 */
export const SignatureAmbientLight: React.FC = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
    {/* Lamp core – small, hot */}
    <div
      className="ambient-layer absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[260px] sm:w-[560px] sm:h-[340px] rounded-full"
      style={{
        background:
          "radial-gradient(closest-side, rgba(43,229,154,0.5) 0%, rgba(43,229,154,0.16) 55%, rgba(43,229,154,0) 100%)",
      }}
    />
    {/* Wide diffuse wash */}
    <div
      className="ambient-layer absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full"
      style={{
        background:
          "radial-gradient(closest-side, rgba(43,229,154,0.2) 0%, rgba(43,229,154,0.06) 55%, rgba(43,229,154,0) 100%)",
      }}
    />
    {/* Floor reflection bounce */}
    <div
      className="ambient-layer absolute left-1/2 bottom-0 -translate-x-1/2 w-[90vw] max-w-[1100px] h-[180px]"
      style={{
        background:
          "radial-gradient(ellipse at 50% 100%, rgba(43,229,154,0.26) 0%, rgba(43,229,154,0) 70%)",
      }}
    />
  </div>
);
