"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

export function PublishersCtaBanner({ className }: { className?: string }) {
  const { t } = useLanguage();
  const c = t.publishersCta;

  return (
    <section
      className={`relative overflow-hidden rounded-2xl border border-[#5B47FB]/30 bg-gradient-to-br from-[#5B47FB]/15 via-[#0c1520] to-[#020810] px-6 py-8 sm:px-10 sm:py-10 ${className ?? ""}`}
    >
      <div className="relative max-w-[720px]">
        <p className="text-[11px] font-bold tracking-[0.15em] text-[#a89bff]">
          {c.eyebrow}
        </p>
        <p className="mt-3 text-[17px] font-semibold leading-[1.55] text-white sm:text-[19px]">
          {c.body}
        </p>
        <Link
          href="/solutions/publishers/demo"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#5B47FB] px-7 py-3.5 text-[12px] font-bold tracking-[0.08em] text-white transition hover:bg-[#4B39E8]"
        >
          {c.button}
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
        </Link>
      </div>
    </section>
  );
}
