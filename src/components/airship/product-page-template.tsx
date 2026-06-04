"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { AirshipHeader } from "@/components/airship/header";
import { AirshipFooter } from "@/components/airship/footer";
import { PublishersCtaBanner } from "@/components/airship/publishers-cta-banner";
import { AdvertisersCtaBanner } from "@/components/airship/advertisers-cta-banner";
import { BrandMark } from "@/components/airship/brand-logo";
import { ProductPageVisual, ProductPageInPageNav } from "@/components/airship/product-page-visual";
import { useLanguage } from "@/contexts/language-context";
import { enrichProductPage } from "@/lib/pages/enrich-page";
import type { ProductPage } from "@/lib/pages/types";
import { cn } from "@/lib/utils";

export function ProductPageTemplate({
  page,
  basePath,
}: {
  page: ProductPage;
  basePath: "platform" | "solutions";
}) {
  const { t } = useLanguage();
  const copy = t.productPage;
  const enriched = enrichProductPage(page, copy, t.navTitles, basePath);

  const isPublisherPage =
    page.category.toLowerCase().includes("traffic partner") ||
    page.category.toLowerCase().includes("publisher") ||
    page.slug === "publishers";
  const isAdvertiserPage =
    page.category.toLowerCase().includes("advertiser") || page.slug === "advertisers";
  const demoHref = isAdvertiserPage
    ? "/signup?type=advertiser"
    : isPublisherPage
      ? "/signup?type=publisher"
      : "/signup";

  const navItems = [
    { id: "overview", title: copy.howItWorks },
    { id: "deep-dive", title: copy.deepDive },
    { id: "audience", title: copy.audienceTitle },
    { id: "faq", title: copy.faqTitle },
    { id: "related", title: copy.relatedTitle },
  ];

  return (
    <div className="min-h-screen bg-[#020810] font-sans text-white">
      <AirshipHeader />

      {/* Hero — compact 2-col on lg */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#020810] via-[#041018] to-[#062030]" />
          <div
            className="absolute bottom-0 left-1/2 h-[200px] w-full max-w-[800px] -translate-x-1/2 opacity-50"
            style={{
              background:
                "radial-gradient(ellipse at center bottom, rgba(91,71,251,0.4) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_380px] lg:gap-16 lg:py-20">
          <div className="order-2 lg:order-1">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <BrandMark size={32} />
              <span className="text-[11px] font-bold tracking-[0.15em] text-[#a89bff]">
                {page.eyebrow}
              </span>
            </div>
            <h1 className="text-[clamp(1.85rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.02em]">
              {page.title}
            </h1>
            <p className="mt-5 max-w-[540px] text-[15px] leading-[1.7] text-white/75 sm:text-[16px]">
              {page.description}
            </p>
            <p className="mt-3 text-[14px] font-semibold text-[#a89bff] sm:text-[15px]">
              {page.heroHighlight}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={demoHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#5B47FB] px-7 py-3.5 text-[12px] font-bold tracking-[0.08em] text-white transition hover:bg-[#4B39E8]"
              >
                {t.common.bookDemo}
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
              <a
                href="#deep-dive"
                className="text-[12px] font-bold tracking-[0.08em] text-white/60 transition hover:text-white"
              >
                {copy.deepDive} ↓
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <ProductPageVisual type={enriched.visual} title={page.title} className="min-h-[240px] lg:min-h-[280px]" />
          </div>
        </div>
      </section>

      {isPublisherPage && (
        <section className="border-b border-white/[0.06] bg-[#041018] py-8 sm:py-10">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <PublishersCtaBanner />
          </div>
        </section>
      )}

      {isAdvertiserPage && (
        <section className="border-b border-white/[0.06] bg-[#041018] py-8 sm:py-10">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <AdvertisersCtaBanner />
          </div>
        </section>
      )}

      {/* Metrics strip */}
      <section className="border-b border-white/[0.06] bg-[#041018]">
        <div className="mx-auto grid max-w-[1200px] divide-y divide-white/[0.06] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {enriched.metrics.map((m) => (
            <div key={m.label} className="px-5 py-8 text-center sm:px-8">
              <p className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-white">
                {m.value}
              </p>
              <p className="mt-1 text-[13px] text-white/50">{m.label}</p>
            </div>
          ))}
        </div>
        <p className="pb-4 text-center text-[10px] italic text-white/30">{copy.illustrativeNote}</p>
      </section>

      {/* How it works */}
      <section id="overview" className="scroll-mt-20 bg-white py-16 text-[#0a0a0a] sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.02em]">
            {copy.howItWorks}
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
            {enriched.steps.map((step, i) => (
              <div key={step.number} className="relative">
                {i < enriched.steps.length - 1 && (
                  <div className="absolute left-[19px] top-10 hidden h-[calc(100%+2rem)] w-px bg-[#e5e5e5] md:block lg:left-1/2 lg:top-12 lg:h-px lg:w-[calc(100%+2.5rem)] lg:-translate-y-1/2" />
                )}
                <div className="flex gap-4 md:flex-col md:items-start lg:items-center lg:text-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#5B47FB] text-[12px] font-bold text-white">
                    {step.number}
                  </span>
                  <div className="lg:px-2">
                    <h3 className="text-[16px] font-bold leading-snug">{step.title}</h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#555]">{step.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep dive + sidebar */}
      <section id="deep-dive" className="scroll-mt-20 border-t border-[#e5e5e5] bg-white py-16 text-[#0a0a0a] sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2 lg:hidden">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="shrink-0 rounded-full border border-[#e5e5e5] px-4 py-2 text-[12px] font-semibold text-[#444] transition hover:border-[#5B47FB] hover:text-[#5B47FB]"
              >
                {item.title}
              </a>
            ))}
          </div>
          <div className="grid gap-12 lg:grid-cols-[220px_1fr_280px] lg:gap-10 xl:grid-cols-[240px_1fr_300px]">
            <div className="hidden lg:block">
              <ProductPageInPageNav items={navItems} label={copy.inThisPage} />
            </div>

            <div className="min-w-0 space-y-16 sm:space-y-20">
              <div>
                <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.02em]">
                  {copy.deepDive}
                </h2>
              </div>
              {enriched.extendedSections.map((section, i) => (
                <article
                  key={section.heading}
                  className={cn(
                    "grid gap-8 md:grid-cols-2 md:items-start md:gap-10",
                    i % 2 === 1 && "md:[&>div:first-child]:order-2"
                  )}
                >
                  <div>
                    <h3 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold leading-[1.15] tracking-[-0.02em]">
                      {section.heading}
                    </h3>
                    <p className="mt-4 text-[15px] leading-[1.75] text-[#444]">{section.body}</p>
                  </div>
                  <div className="rounded-xl bg-[#f5f5f7] p-6 sm:p-8">
                    {i % 2 === 0 ? (
                      <ul className="space-y-3">
                        {page.bullets.map((b) => (
                          <li key={b} className="flex gap-2.5 text-[14px] text-[#333]">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5B47FB]" strokeWidth={2.5} />
                            {b}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div>
                        <p className="text-[11px] font-bold tracking-[0.12em] text-[#5B47FB]">
                          {page.category.toUpperCase()}
                        </p>
                        <p className="mt-3 text-[18px] font-bold leading-snug text-[#0a0a0a]">
                          {page.heroHighlight}
                        </p>
                        <ProductPageVisual
                          type={enriched.visual}
                          title={page.title}
                          className="mt-5 min-h-[160px] border-[#e5e5e5] bg-[#0a1628] !shadow-none"
                        />
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <aside className="order-first lg:order-none lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-[#e5e5e5] bg-[#fafafa] p-6">
                <div className="mb-4 flex items-center gap-2">
                  <BrandMark size={24} />
                  <span className="text-[11px] font-bold tracking-[0.1em] text-[#666]">
                    {copy.keyCapabilities}
                  </span>
                </div>
                <p className="mb-1 text-[12px] font-medium text-[#888]">{page.category}</p>
                <ul className="space-y-3 border-t border-[#e5e5e5] pt-4">
                  {page.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5 text-[14px] text-[#333]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5B47FB]" strokeWidth={2.5} />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/"
                  className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-bold tracking-[0.08em] text-[#5B47FB] transition hover:gap-2.5"
                >
                  {t.common.exploreBrand}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Audience split */}
      <section id="audience" className="scroll-mt-20 bg-[#020810] py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.02em]">
            {copy.audienceTitle}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
            {[enriched.audience.publishers, enriched.audience.advertisers].map((block) => (
              <div
                key={block.title}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-8"
              >
                <h3 className="text-[18px] font-bold text-[#a89bff]">{block.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-white/70">{block.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {block.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[14px] text-white/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5B47FB]" strokeWidth={2.5} />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 bg-white py-16 text-[#0a0a0a] sm:py-24">
        <div className="mx-auto max-w-[800px] px-5 sm:px-8">
          <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.02em]">
            {copy.faqTitle}
          </h2>
          <div className="mt-10 divide-y divide-[#e5e5e5]">
            {enriched.faqs.map((faq) => (
              <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {enriched.related.length > 0 && (
        <section id="related" className="scroll-mt-20 border-t border-[#e5e5e5] bg-[#fafafa] py-16 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-[#0a0a0a]">
              {copy.relatedTitle}
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {enriched.related.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group rounded-xl border border-[#e5e5e5] bg-white p-5 transition hover:border-[#5B47FB]/40 hover:shadow-md"
                >
                  <p className="text-[10px] font-bold tracking-[0.1em] text-[#888]">{link.category}</p>
                  <p className="mt-2 flex items-start justify-between gap-2 text-[15px] font-bold text-[#0a0a0a] group-hover:text-[#5B47FB]">
                    {link.title}
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-40 transition group-hover:opacity-100" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-white/[0.06] bg-[#020810] py-16 sm:py-20">
        <div className="mx-auto max-w-[640px] px-5 text-center sm:px-8">
          <BrandMark size={40} className="mx-auto" />
          <h2 className="mt-6 text-[clamp(1.5rem,3vw,2rem)] font-bold tracking-[-0.02em]">
            {copy.readyTitle}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.65] text-white/60">{copy.readySub}</p>
          <Link
            href={demoHref}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#5B47FB] px-8 py-3.5 text-[12px] font-bold tracking-[0.08em] text-white transition hover:bg-[#4B39E8]"
          >
            {t.common.bookDemo}
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </Link>
        </div>
      </section>

      <AirshipFooter />
    </div>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="py-5">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-start justify-between gap-4 text-left"
      >
        <span className="text-[15px] font-bold leading-snug text-[#0a0a0a] sm:text-[16px]">
          {question}
        </span>
        <ChevronDown
          className={cn("mt-0.5 h-5 w-5 shrink-0 text-[#888] transition", open && "rotate-180")}
        />
      </button>
      {open && (
        <p className="mt-3 text-[14px] leading-[1.7] text-[#555] animate-fade-in">{answer}</p>
      )}
    </div>
  );
}
