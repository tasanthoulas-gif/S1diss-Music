import React from "react";
import { ShieldCheck, Lock, Sliders, ExternalLink, Calendar, Terminal } from "lucide-react";
import { useCookieConsent } from "../cookie-consent";
import { soundManager } from "../../utils/sound";

export const CompliancePanel: React.FC = () => {
  const { openSettings } = useCookieConsent();

  return (
    <div className="w-full max-w-4xl mx-auto py-1 sm:py-3 text-left">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2be59a]/10 border border-[#2be59a]/25 text-xs font-mono text-[#2be59a] mb-2">
          <ShieldCheck className="size-3" />
          <span>S1DISS · PRIVACY &amp; COOKIES</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
          Πολιτική Cookies
        </h2>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto mt-1">
          Εδώ περιγράφονται οι τεχνολογίες αποθήκευσης και οι εξωτερικές υπηρεσίες που χρησιμοποιεί
          ο ιστότοπος.
        </p>
      </div>

      {/* Main Glass Policy Card */}
      <div
        data-scrollable="true"
        className="panel-3d-chassis select-text p-5 sm:p-8 space-y-6 border-white/10 max-h-[58vh] overflow-y-auto pr-3 sm:pr-6"
      >
        {/* Section 1 */}
        <section className="space-y-2.5 pb-5 border-b border-white/10">
          <div className="flex items-center gap-2 text-white">
            <Lock className="size-4 text-[#2be59a]" />
            <h3 className="font-display text-base sm:text-lg font-bold">
              1. Απαραίτητη αποθήκευση
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Το localStorage χρησιμοποιείται για να θυμάται την επιλογή σας σχετικά με το εξωτερικό
            περιεχόμενο. Δεν χρησιμοποιούμε analytics, διαφημιστικά pixels ή marketing trackers.
          </p>
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/8">
            <div className="flex items-center gap-2">
              <Terminal className="size-3.5 text-[#2be59a]" />
              <code className="text-xs font-mono text-[#2be59a] font-semibold">
                s1dis_cookie_consent
              </code>
            </div>
            <p className="text-xs text-neutral-400 mt-1">
              First-party localStorage item με την επιλογή, την ημερομηνία και την έκδοση της
              συγκατάθεσης. Απαραίτητο για να αποθηκεύονται οι ρυθμίσεις σας.
            </p>
          </div>
        </section>

        {/* Section 2 */}
        <section className="space-y-2.5 pb-5 border-b border-white/10">
          <div className="flex items-center gap-2 text-white">
            <ExternalLink className="size-4 text-[#2be59a]" />
            <h3 className="font-display text-base sm:text-lg font-bold">
              2. Εξωτερικό περιεχόμενο
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Το Spotify player και οι γραμματοσειρές Google δεν φορτώνονται πριν δώσετε συγκατάθεση
            στην κατηγορία «Εξωτερικό περιεχόμενο». Οι υπηρεσίες αυτές μπορεί να λαμβάνουν τεχνικά
            δεδομένα, όπως τη διεύθυνση IP, και να εφαρμόζουν δικές τους πολιτικές.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/8">
              <strong className="text-xs text-white block">Spotify Embed</strong>
              <span className="text-[11px] text-neutral-400 block mt-0.5">
                Πάροχος: Spotify AB · αναπαραγωγή μουσικής · φορτώνεται μόνο μετά από συγκατάθεση.
              </span>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/8">
              <strong className="text-xs text-white block">Google Fonts</strong>
              <span className="text-[11px] text-neutral-400 block mt-0.5">
                Πάροχος: Google LLC · γραμματοσειρές Syne και Inter · φορτώνονται μόνο μετά από
                συγκατάθεση.
              </span>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="space-y-3 pb-5 border-b border-white/10">
          <div className="flex items-center gap-2 text-white">
            <Sliders className="size-4 text-[#2be59a]" />
            <h3 className="font-display text-base sm:text-lg font-bold">3. Αλλαγή ή ανάκληση</h3>
          </div>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Μπορείτε να αλλάξετε ή να ανακαλέσετε την επιλογή σας οποιαδήποτε στιγμή από τις
            ρυθμίσεις cookies. Η ανάκληση σταματά τις μελλοντικές φορτώσεις των εξωτερικών
            υπηρεσιών.
          </p>
          <button
            type="button"
            onClick={() => {
              soundManager.playUiClick();
              openSettings();
            }}
            className="btn-3d py-2 px-4 rounded-xl text-xs font-bold bg-[#2be59a] text-[#090b0e] hover:brightness-110 active:scale-95 transition-all shadow-md shadow-[#2be59a]/20"
          >
            Άνοιγμα Ρυθμίσεων Cookies
          </button>
        </section>

        {/* Section 4 */}
        <section className="space-y-2">
          <h3 className="font-display text-sm font-bold text-white">4. Ενημερώσεις</h3>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Η πολιτική μπορεί να ενημερώνεται όταν αλλάζουν οι τεχνολογίες του ιστότοπου. Η παρούσα
            τεχνική περιγραφή δεν αποτελεί νομική συμβουλή ή εγγύηση συμμόρφωσης.
          </p>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-500 pt-1">
            <Calendar className="size-3 text-[#2be59a]" />
            <span>Τελευταία ενημέρωση: 28 Σεπτεμβρίου 2026.</span>
          </div>
        </section>
      </div>

      {/* Original Footer */}
      <footer className="mt-6 text-center text-xs text-neutral-400 space-y-2">
        <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-400">
          © {new Date().getFullYear()} S1diss
        </div>
        <div className="flex items-center justify-center gap-4 text-xs">
          <button
            type="button"
            onClick={() => {
              soundManager.playUiClick();
              openSettings();
            }}
            className="text-neutral-400 hover:text-[#2be59a] transition-colors underline underline-offset-4"
          >
            Ρυθμίσεις Cookies
          </button>
          <span className="text-neutral-600">·</span>
          <span className="text-neutral-500 font-mono text-[11px]">All Rights Reserved</span>
        </div>
      </footer>
    </div>
  );
};
