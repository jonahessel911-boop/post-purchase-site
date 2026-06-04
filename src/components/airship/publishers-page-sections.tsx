"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

export function PublishersPageSections() {
  const { t } = useLanguage();
  const copy = t.liveDemo.publishersPage;

  return (
    <>
      <section className="relative z-10 border-t border-white/[0.06] bg-[#020810] py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-[11px] font-bold tracking-[0.15em] text-[#5B47FB]">
                {t.navSections.forPublishers.toUpperCase()}
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em]">
                {copy.howTitle}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-white/60">{copy.heroSub}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {copy.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/10 bg-[#0c1520]/85 p-4 backdrop-blur-md"
                >
                  <p className="text-[10px] font-bold tracking-wider text-white/40">{m.label}</p>
                  <p className="mt-1 text-[22px] font-bold text-[#a89bff]">{m.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/[0.06] py-16 sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(91,71,251,0.12) 0%, transparent 60%)",
          }}
        />

        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-[11px] font-bold tracking-[0.15em] text-[#a89bff]">{copy.howEyebrow}</p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {copy.howSteps.map((step, i) => (
              <div
                key={step.title}
                className="rounded-xl border border-white/10 bg-[#0c1520]/85 p-6 backdrop-blur-md transition hover:border-[#5B47FB]/30"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5B47FB] text-[11px] font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[16px] font-bold">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-white/55">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="#live-demo"
              className="inline-flex items-center gap-2 rounded-full bg-[#5B47FB] px-8 py-3.5 text-[12px] font-bold tracking-[0.08em] text-white transition hover:bg-[#4B39E8]"
            >
              {t.publishersCta.button}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
            <p className="flex items-center gap-2 text-[13px] text-white/40">
              <Check className="h-4 w-4 text-emerald-400" />
              {t.liveDemo.resultText.slice(0, 60)}…
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
