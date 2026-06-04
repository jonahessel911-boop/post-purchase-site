"use client";

import { LanguageProvider } from "@/contexts/language-context";
import { LanguagePopup } from "@/components/airship/language-popup";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      {children}
      <LanguagePopup />
    </LanguageProvider>
  );
}
