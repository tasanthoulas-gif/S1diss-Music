import React, { useEffect, useState } from "react";
import { Send, Copy, Check, MessageSquareCode, Sparkles, Clock, MapPin, Zap } from "lucide-react";
import { soundManager } from "../../utils/sound";

const InstagramIcon: React.FC<{ className?: string }> = ({ className = "size-5" }) => (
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

const INSTAGRAM_URL =
  "https://www.instagram.com/s1diss.x?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw==";

const TOPICS = [
  "Recording Session",
  "Mixing & Mastering",
  "Beat License",
  "Custom Collab",
] as const;
type Topic = (typeof TOPICS)[number];

function presetMessage(topic: Topic): string {
  switch (topic) {
    case "Recording Session":
      return "Γεια σου S1diss! Ενδιαφέρομαι για Recording Session στο studio (€10/h). Ποια είναι η διαθεσιμότητά σου για τις επόμενες μέρες;";
    case "Mixing & Mastering":
      return "Γεια σου S1! Θέλω πληροφορίες για Mixing & Mastering (€40/track). Έχω έτοιμα stems/audio files.";
    case "Beat License":
      return "Γεια σου S1diss! Ενδιαφέρομαι για Beat License (€50). Πώς μπορούμε να προχωρήσουμε με stems & contract;";
    default:
      return "Γεια σου S1diss! Θα ήθελα πληροφορίες για custom παραγωγή / studio project.";
  }
}

/** Clipboard with a legacy fallback (non-secure contexts / sandboxed previews). */
async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

interface ContactPanelProps {
  selectedSubject?: string;
  selectionKey?: number;
}

export const ContactPanel: React.FC<ContactPanelProps> = ({
  selectedSubject = "Recording Session",
  selectionKey = 0,
}) => {
  const [topic, setTopic] = useState<Topic>(
    (TOPICS as readonly string[]).includes(selectedSubject)
      ? (selectedSubject as Topic)
      : "Custom Collab",
  );
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  // Keep in sync with the service card the user clicked on panel 3
  useEffect(() => {
    if ((TOPICS as readonly string[]).includes(selectedSubject)) {
      setTopic(selectedSubject as Topic);
    }
  }, [selectedSubject, selectionKey]);

  useEffect(() => {
    if (copyState === "idle") return;
    const t = window.setTimeout(() => setCopyState("idle"), 2500);
    return () => window.clearTimeout(t);
  }, [copyState]);

  const handleCopy = async () => {
    soundManager.playUiClick();
    const ok = await copyToClipboard(presetMessage(topic));
    setCopyState(ok ? "copied" : "failed");
  };

  const copyLabel =
    copyState === "copied"
      ? "Αντιγράφηκε!"
      : copyState === "failed"
        ? "Δεν ήταν δυνατή η αντιγραφή"
        : "Αντιγραφή Μηνύματος";

  return (
    <div className="w-full max-w-4xl mx-auto py-1 sm:py-3">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f43f9e]/15 border border-[#f43f9e]/30 text-xs font-mono text-[#f43f9e] mb-2">
          <Sparkles className="size-3" />
          <span>DIRECT STUDIO COMM CHANNEL</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
          Instagram Direct Message
        </h2>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto mt-1">
          Για πληροφορίες, διαθεσιμότητα studio, custom beats ή οτιδήποτε άλλο — γράψε μου DM και
          απαντάω άμεσα.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Main Instagram card */}
        <div className="lg:col-span-7 panel-3d-chassis p-5 sm:p-7 flex flex-col justify-between border-white/10 group">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-2xl bg-gradient-to-tr from-[#f43f9e]/30 to-[#2be59a]/20 border border-white/15 flex items-center justify-center text-[#2be59a]">
                  <InstagramIcon className="size-6 text-[#2be59a]" />
                </div>
                <div>
                  <span className="text-sm font-bold text-white font-display block">@s1diss.x</span>
                  <span className="text-xs font-mono text-[#2be59a] flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-[#2be59a] animate-pulse" />
                    ONLINE &amp; ACTIVE
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300">
                FAST RESPONSE
              </span>
            </div>

            <h3 className="font-display text-lg font-bold text-white mt-5">
              Στείλε DM στο Instagram
            </h3>

            {/* Topic chooser */}
            <div
              className="mt-5 pt-4 border-t border-white/10"
              data-interactive="true"
              role="group"
              aria-label="Επιλογή θέματος"
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-2">
                Επιλογή Θέματος (Quick Prompt):
              </span>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((t) => {
                  const isSelected = topic === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={(e) => {
                        e.stopPropagation();
                        soundManager.playUiClick();
                        setTopic(t);
                        setCopyState("idle");
                      }}
                      className={`btn-3d px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-150 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2be59a]/60 ${
                        isSelected
                          ? "bg-[#2be59a] text-[#0a0b0d] shadow-md shadow-[#2be59a]/30"
                          : "bg-white/5 text-neutral-300 hover:text-white hover:bg-white/10 border border-white/10"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>

              {/* Message preview */}
              <div className="mt-4 p-3.5 rounded-xl bg-black/50 border border-white/10 relative select-text">
                <p className="text-xs text-neutral-200 font-mono italic pr-9 leading-relaxed">
                  &quot;{presetMessage(topic)}&quot;
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    void handleCopy();
                  }}
                  title="Αντιγραφή κειμένου"
                  aria-label="Αντιγραφή κειμένου"
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                >
                  {copyState === "copied" ? (
                    <Check className="size-4 text-[#2be59a]" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div
            className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3"
            data-interactive="true"
          >
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playUiClick()}
              className="btn-3d flex-1 py-3 px-5 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-[#2be59a] via-[#33eea3] to-[#25d48c] text-[#090b0e] flex items-center justify-center gap-2 shadow-lg shadow-[#2be59a]/30 hover:brightness-110 active:scale-95 transition-all"
            >
              <Send className="size-4" />
              <span>Άνοιγμα DM στο Instagram</span>
            </a>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                void handleCopy();
              }}
              className="btn-3d py-3 px-4 rounded-xl text-xs font-semibold text-neutral-300 hover:text-white bg-white/10 hover:bg-white/15 border border-white/10 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {copyState === "copied" ? (
                <Check className="size-4 text-[#2be59a]" />
              ) : (
                <Copy className="size-4" />
              )}
              <span>{copyLabel}</span>
            </button>
          </div>
        </div>

        {/* Side info */}
        <div className="lg:col-span-5 flex flex-col space-y-3">
          <div className="glass-card p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2.5 text-[#2be59a] mb-1.5">
              <Clock className="size-4" />
              <span className="text-xs font-bold uppercase font-mono">Response Time</span>
            </div>
            <h4 className="text-sm font-bold text-white font-display">
              Άμεση Απάντηση (Within Hours)
            </h4>
            <p className="text-xs text-neutral-400 mt-1">
              Όλα τα αιτήματα για sessions, beats και mixing απαντώνται απευθείας από τον S1diss.
            </p>
          </div>
          <div className="glass-card p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2.5 text-[#2be59a] mb-1.5">
              <MapPin className="size-4" />
              <span className="text-xs font-bold uppercase font-mono">Studio Time</span>
            </div>
            <h4 className="text-sm font-bold text-white font-display">In-Room Tracking Sessions</h4>
            <p className="text-xs text-neutral-400 mt-1">
              Κλείσε χρόνο στο studio για live vocal recording, take comping και feedback σε
              πραγματικό χρόνο.
            </p>
          </div>
          <div className="glass-card p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2.5 text-[#f43f9e] mb-1.5">
              <Zap className="size-4" />
              <span className="text-xs font-bold uppercase font-mono">Direct Collabs</span>
            </div>
            <h4 className="text-sm font-bold text-white font-display">
              Exclusive Custom Productions
            </h4>
            <p className="text-xs text-neutral-400 mt-1">
              Για custom beats, exclusive licenses και studio consultation, στείλε μήνυμα με το
              vision σου.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-center">
            <span className="text-[11px] font-mono text-neutral-500 flex items-center justify-center gap-1.5">
              <MessageSquareCode className="size-3.5 text-[#2be59a]" />
              Official Instagram: @s1diss.x
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
