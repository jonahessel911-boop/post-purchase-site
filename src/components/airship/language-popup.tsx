"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/language-context";
import { BRAND } from "@/lib/brand";

export function LanguagePopup() {
  const { showPopup, ready, setLocale, t } = useLanguage();

  if (!ready || !showPopup) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-5 backdrop-blur-sm">
      <div
        className="w-full max-w-md animate-fade-in rounded-2xl bg-white p-8 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lang-popup-title"
      >
        <div className="flex flex-col items-center text-center">
          <Image src="/logo.png" alt={BRAND} width={48} height={48} className="object-contain" />
          <h2
            id="lang-popup-title"
            className="mt-5 text-[22px] font-bold tracking-tight text-[#0a0a0a]"
          >
            {t.popup.title}
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[#666]">
            {t.popup.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setLocale("nl")}
            className="rounded-xl border-2 border-[#5B47FB] bg-[#5B47FB] px-4 py-4 text-[15px] font-bold text-white transition hover:bg-[#4B39E8]"
          >
            🇳🇱 {t.popup.dutch}
          </button>
          <button
            type="button"
            onClick={() => setLocale("en")}
            className="rounded-xl border-2 border-[#e5e5e5] bg-white px-4 py-4 text-[15px] font-bold text-[#0a0a0a] transition hover:border-[#5B47FB] hover:text-[#5B47FB]"
          >
            🇬🇧 {t.popup.english}
          </button>
        </div>
      </div>
    </div>
  );
}
