"use client";

import { Check } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

export function PublishersDemoBenefits() {
  const { t } = useLanguage();
  const d = t.publishersDemo;

  return (
    <section className="relative border-t border-white/[0.06] bg-[#041018] py-16 sm:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at center top, rgba(91,71,251,0.1) 0%, transparent 55%)",
        }}
      />
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <p className="text-[11px] font-bold tracking-[0.15em] text-[#a89bff]">
          {t.navSections.forPublishers}
        </p>
        <h2 className="mt-3 max-w-[640px] text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-[1.12] tracking-[-0.02em]">
          {d.whyTitle}
        </h2>
        <p className="mt-4 max-w-[640px] text-[15px] leading-[1.65] text-white/60">{d.whySub}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {d.benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-xl border border-white/10 bg-[#0c1520]/85 p-5 backdrop-blur-md sm:p-6"
            >
              <div className="flex gap-3">
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#5B47FB]/15">
                  <Check className="h-3.5 w-3.5 text-[#5B47FB]" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold leading-snug text-white">{benefit.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-white/55">{benefit.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
