"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AirshipHeader } from "@/components/airship/header";
import { AirshipFooter } from "@/components/airship/footer";
import { PublishersLiveDemo } from "@/components/airship/publishers-live-demo";
import { PublishersDemoBenefits } from "@/components/airship/publishers-demo-benefits";
import { useLanguage } from "@/contexts/language-context";

export default function PublishersDemoPage() {
  const { t } = useLanguage();
  const d = t.publishersDemo;

  return (
    <div className="min-h-screen bg-[#020810] font-sans text-white">
      <AirshipHeader />

      <section id="live-demo" className="relative scroll-mt-20 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#020810] via-[#041018] to-[#062030]" />
          <div
            className="absolute bottom-0 left-1/2 h-[420px] w-[140%] -translate-x-1/2 rounded-[100%] opacity-80"
            style={{
              background:
                "radial-gradient(ellipse at center bottom, rgba(91,71,251,0.45) 0%, rgba(75,57,232,0.2) 35%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-[120px] left-1/2 h-[2px] w-[80%] -translate-x-1/2"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(91,71,251,0.5) 20%, rgba(91,71,251,0.9) 50%, rgba(91,71,251,0.5) 80%, transparent)",
              boxShadow: "0 0 40px rgba(91,71,251,0.4)",
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-5 pb-16 pt-10 lg:grid-cols-[1fr_1.1fr] lg:gap-4 lg:px-12 lg:pb-20 lg:pt-8">
          <div className="max-w-[560px]">
            <span className="inline-block rounded-full border border-[#5B47FB]/30 bg-[#5B47FB]/10 px-3 py-1 text-[10px] font-bold tracking-[0.15em] text-[#a89bff]">
              {t.liveDemo.pageLabel}
            </span>
            <h1 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em]">
              {d.title}
            </h1>
            <p className="mt-6 max-w-[480px] text-[15px] leading-[1.65] text-white/75">
              {d.sub}
            </p>
            <Link
              href="/signup?type=publisher"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#5B47FB] px-8 py-3.5 text-[13px] font-bold tracking-[0.08em] text-white transition hover:bg-[#4B39E8]"
            >
              {d.signUp}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
          </div>

          <PublishersLiveDemo />
        </div>
      </section>

      <PublishersDemoBenefits />

      <AirshipFooter variant="publisher" />
    </div>
  );
}
