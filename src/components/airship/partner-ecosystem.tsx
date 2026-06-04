"use client";

import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/airship/brand-logo";
import { useLanguage } from "@/contexts/language-context";

function PartnerCard({ name, sub, style, className }: { name: string; sub: string; style: string; className?: string }) {
  return (
    <div className={cn("group relative flex h-[72px] items-center justify-center rounded-full border border-white/40 bg-white/45 px-6 backdrop-blur-sm transition-all duration-300 ease-out hover:scale-105 hover:border-white/70 hover:bg-white/65 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]", className)}>
      <div className="text-center leading-tight">
        <p className={cn("text-[13px] sm:text-[14px]", style)}>{name}</p>
        {sub && <p className="text-[11px] font-medium text-[#444]">{sub}</p>}
      </div>
    </div>
  );
}

export function PartnerEcosystemSection() {
  const { t } = useLanguage();
  const tiles = t.partners.tiles;
  const topPartners = [
    { ...tiles.cms, style: "font-bold text-[#0a1628]" },
    { ...tiles.leadAgency, style: "font-semibold text-[#5B47FB]" },
    { ...tiles.comparison, style: "font-bold text-[#0a1628]" },
    { ...tiles.crm, style: "font-medium text-[#444]" },
  ];
  const bottomPartners = [
    { ...tiles.metaCapi, style: "font-bold text-[#1877F2]" },
    { ...tiles.supabase, style: "font-semibold text-[#3ECF8E] lowercase" },
    { ...tiles.analytics, style: "font-semibold text-[#666]" },
    { ...tiles.tagManager, style: "font-medium text-[#0a1628]" },
  ];

  return (
    <section className="relative overflow-hidden py-20 sm:py-28" style={{ background: "linear-gradient(180deg, #b8dff5 0%, #5ecfdb 45%, #2ec4b6 100%)" }}>
      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
        <div className="text-center">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.02em] text-[#0a1628]">{t.partners.title}</h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[15px] leading-[1.65] text-[#1a3a4a]">{t.partners.sub}</p>
          <button type="button" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0a1628] px-7 py-3.5 text-[11px] font-bold tracking-[0.08em] text-white transition hover:bg-[#141e30]">
            {t.partners.cta}
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>
        <div className="relative mx-auto mt-16 max-w-[960px]">
          <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {topPartners.map((p) => (
              <PartnerCard key={p.name} name={p.name} sub={p.sub} style={p.style} />
            ))}
          </div>
          <div className="relative z-10 my-0 flex h-[80px] items-center justify-center sm:h-[72px]">
            <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-[#5B47FB]/50" />
            <div className="relative z-20 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white shadow-lg">
              <BrandMark size={40} />
            </div>
          </div>
          <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {bottomPartners.map((p) => (
              <PartnerCard key={p.name} name={p.name} sub={p.sub} style={p.style} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
