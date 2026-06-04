"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";

const industryIds = ["energy", "solar", "insurance", "finance", "telecom"] as const;

export function IndustriesSection() {
  const { t } = useLanguage();
  const [active, setActive] = useState<(typeof industryIds)[number]>("energy");
  const current = t.industries.items[active];
  const brandLabel =
    active === "insurance" || active === "finance"
      ? t.common.exampleAdvertiser
      : t.common.examplePublisher;

  return (
    <section className="relative z-10 bg-[#020810] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <h2 className="text-center text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
          {t.industries.title}
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-[340px_1fr] lg:gap-20">
          <div>
            <div className="mb-6 flex items-center gap-2 text-[11px] font-bold tracking-[0.15em] text-[#5B47FB]">
              <ChevronRight className="h-3.5 w-3.5" />
              {t.industries.eyebrow}
            </div>
            <div className="divide-y divide-white/10">
              {industryIds.map((id) => {
                const item = t.industries.items[id];
                const isActive = id === active;
                return (
                  <button key={id} type="button" onClick={() => setActive(id)} className="w-full py-5 text-left transition">
                    <div className="flex items-center justify-between">
                      <span className={cn("text-[15px] font-semibold transition", isActive ? "text-[#5B47FB]" : "text-white/80 hover:text-white")}>
                        {item.name}
                      </span>
                      {!isActive && <ArrowUpRight className="h-3.5 w-3.5 text-white/30" strokeWidth={1.5} />}
                      {isActive && <ChevronRight className="h-4 w-4 text-[#5B47FB]" strokeWidth={2} />}
                    </div>
                    {isActive && (
                      <p className="mt-3 text-[14px] leading-[1.65] text-white/55 animate-fade-in">{item.description}</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div key={active} className="animate-fade-in">
            <div className="flex items-start justify-between">
              <span className="text-[18px] font-bold tracking-[0.12em] text-white">{brandLabel}</span>
              <button type="button" className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] text-white/60 transition hover:text-white">
                {t.industries.learnMore}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
            <p className="mt-2 text-[11px] font-medium tracking-wide text-white/35">{t.common.placeholderTestimonial}</p>
            <div className="mt-8">
              <span className="text-[64px] font-serif leading-none text-white/20">&ldquo;</span>
              <blockquote className="-mt-6 text-[17px] leading-[1.65] text-white/85 sm:text-[18px]">{current.quote}</blockquote>
              <p className="mt-6 text-[13px] font-bold tracking-wide text-white">{t.common.exampleName}</p>
              <p className="mt-0.5 text-[13px] text-white/45">{current.role}</p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {current.stats.map((label, i) => (
                <div key={label} className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-6 py-5">
                  <p className="text-[36px] font-bold leading-none tracking-tight text-white">{i === 0 ? "€X" : "Y%"}</p>
                  <p className="mt-2 text-[13px] leading-[1.5] text-white/50">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
