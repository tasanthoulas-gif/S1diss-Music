import React, { useState } from "react";
import { Mic2, Sliders, Disc, Check, ArrowRight, Sparkles } from "lucide-react";
import { soundManager } from "../../utils/sound";

interface ServiceItem {
  id: string;
  title: string;
  price: string;
  unit: string;
  desc: string;
  icon: typeof Mic2;
  highlight: string;
  deliverables: string[];
}

export const ServicesPanel: React.FC<{ onSelectInquiry: (serviceName: string) => void }> = ({
  onSelectInquiry,
}) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const services: ServiceItem[] = [
    {
      id: "recording",
      title: "Recording Session",
      price: "€10",
      unit: "/ hour",
      desc: "Studio time, tracked and comped in the room.",
      icon: Mic2,
      highlight: "POPULAR FOR ARTISTS",
      deliverables: [
        "Studio time with dedicated vocal engineering",
        "Real-time comping & take selection in the room",
        "Custom headphone cue mix & monitoring",
        "Raw audio exported or passed straight to mixing",
      ],
    },
    {
      id: "mixing",
      title: "Mixing & Mastering",
      price: "€40",
      unit: "/ track",
      desc: "Radio-ready balance, depth and loudness.",
      icon: Sliders,
      highlight: "SIGNATURE SOUND",
      deliverables: [
        "Radio-ready balance, depth, punch and loudness",
        "Vocal tuning, de-essing, dynamic surgical EQ",
        "Low-end translation & mono-compatibility check",
        "Standard master (Streaming LUFS) + Uncompressed WAV",
      ],
    },
    {
      id: "license",
      title: "Beat License",
      price: "€50",
      unit: "MP3 / WAV",
      desc: "Exclusive-feel license with stems on request.",
      icon: Disc,
      highlight: "COMMERCIAL READY",
      deliverables: [
        "Exclusive-feel license for all streaming platforms",
        "Untagged 24-bit WAV & 320kbps MP3 exports",
        "Trackout stems included on request",
        "Immediate delivery & distribution clearance",
      ],
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto py-1 sm:py-3">
      {/* Section Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2be59a]/10 border border-[#2be59a]/25 text-xs font-mono text-[#2be59a] mb-2">
          <Sparkles className="size-3" />
          <span>STUDIO SERVICES &amp; PRICING</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
          Production &amp; Engineering
        </h2>
      </div>

      {/* 3 Physical 3D Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {services.map((item) => {
          const Icon = item.icon;
          const isHovered = hoveredCard === item.id;

          return (
            <div
              key={item.id}
              onMouseEnter={() => {
                soundManager.playUiClick();
                setHoveredCard(item.id);
              }}
              onMouseLeave={() => setHoveredCard(null)}
              className={`panel-3d-chassis flex flex-col justify-between p-5 sm:p-6 transition-all duration-300 relative group ${
                isHovered
                  ? "border-[#2be59a] -translate-y-2 shadow-[0_20px_45px_rgba(43,229,154,0.22)]"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              {/* Top Tag */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#2be59a]">
                  {item.highlight}
                </span>
                <div
                  className={`size-10 rounded-xl flex items-center justify-center transition-colors ${
                    isHovered
                      ? "bg-[#2be59a] text-black shadow-lg shadow-[#2be59a]/30"
                      : "bg-white/5 text-[#2be59a] border border-white/10"
                  }`}
                >
                  <Icon className="size-5" />
                </div>
              </div>

              {/* Title & Price */}
              <div>
                <h3 className="font-display text-xl font-bold text-white group-hover:text-[#2be59a] transition-colors">
                  {item.title}
                </h3>

                <div className="flex items-baseline gap-2 mt-2">
                  <span className="font-display text-3xl sm:text-4xl font-black text-[#2be59a] text-glow">
                    {item.price}
                  </span>
                  <span className="text-xs font-mono text-neutral-400 uppercase">{item.unit}</span>
                </div>

                {/* Original Description */}
                <p className="text-xs text-neutral-300 mt-2.5 pb-4 border-b border-white/10 leading-relaxed">
                  {item.desc}
                </p>

                {/* Deliverables List */}
                <ul className="space-y-2 mt-4">
                  {item.deliverables.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-[11px] text-neutral-300">
                      <Check className="size-3.5 text-[#2be59a] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playTransitionWhoosh();
                    onSelectInquiry(item.title);
                  }}
                  className={`btn-3d w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    isHovered
                      ? "bg-[#2be59a] text-[#090b0e] shadow-lg shadow-[#2be59a]/30"
                      : "bg-white/10 text-white hover:bg-white/15 border border-white/10"
                  }`}
                >
                  <span>Book / Inquire DM</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
