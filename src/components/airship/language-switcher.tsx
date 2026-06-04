"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";
import type { Locale } from "@/lib/i18n/types";

export function LanguageSwitcher({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const { locale, setLocale } = useLanguage();

  const options: { code: Locale; label: string }[] = [
    { code: "nl", label: "NL" },
    { code: "en", label: "EN" },
  ];

  return (
    <div
      className={cn(
        "flex items-center rounded-full border p-0.5",
        variant === "dark" ? "border-white/20" : "border-[#e0e0e0] bg-white",
        className
      )}
    >
      {options.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={cn(
            "rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider transition",
            locale === code
              ? "bg-[#5B47FB] text-white"
              : variant === "dark"
                ? "text-white/60 hover:text-white"
                : "text-[#888] hover:text-[#0a0a0a]"
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
