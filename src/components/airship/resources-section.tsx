"use client";

import { ArrowUpRight, ChevronRight, FileText, BarChart2, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/airship/brand-logo";
import { useLanguage } from "@/contexts/language-context";
import { BRAND } from "@/lib/brand";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block border border-[#0a0a0a] px-2.5 py-1 text-[10px] font-bold tracking-[0.1em] text-[#0a0a0a]">{children}</span>
  );
}

function ArticleLink({ title, className }: { title: string; className?: string }) {
  return (
    <button type="button" className={cn("group text-left transition-colors hover:text-[#5B47FB]", className)}>
      <span className="inline-flex items-start gap-1">
        <span className="font-bold leading-snug">{title}</span>
        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
      </span>
    </button>
  );
}

export function ResourcesSection() {
  const { t } = useLanguage();
  const r = t.resources;

  return (
    <section id="resources" className="relative z-10 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-2 text-[11px] font-bold tracking-[0.15em] text-[#666]">
              <ChevronRight className="h-3.5 w-3.5" />
              {r.eyebrow}
            </div>
            <h2 className="whitespace-pre-line text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0a0a0a]">
              {r.title}
            </h2>
          </div>
          <button type="button" className="inline-flex shrink-0 items-center gap-2 self-start text-[11px] font-bold tracking-[0.1em] text-[#0a0a0a] transition hover:gap-3 sm:self-auto">
            {t.common.viewAll}
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <article className="group cursor-pointer">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#0a1628]">
              <div className="absolute left-1/2 top-6 flex -translate-x-1/2 items-center gap-2">
                <BrandMark size={22} />
                <span className="text-[11px] font-bold tracking-[0.04em] text-white">{BRAND}</span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center px-8">
                <p className="whitespace-pre-line text-center text-[clamp(1.25rem,3vw,1.75rem)] font-bold leading-tight text-[#a89bff]">
                  {r.featured.visualTitle}
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <Tag>{r.featured.tag}</Tag>
              <span className="text-[11px] font-medium tracking-wider text-[#888]">{r.featured.readTime}</span>
            </div>
            <ArticleLink title={r.featured.title} className="mt-3 block text-[clamp(1.1rem,2vw,1.35rem)]" />
          </article>

          <div className="flex flex-col gap-10">
            <article className="group cursor-pointer">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0a1628]">
                <div className="absolute left-4 top-4 flex gap-2">
                  {[BarChart2, FileText, Shield].map((Icon, i) => (
                    <div key={i} className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/5">
                      <Icon className="h-3.5 w-3.5 text-white/60" strokeWidth={1.5} />
                    </div>
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5B47FB]/30 to-transparent p-4 pt-12">
                  <p className="whitespace-pre-line text-[13px] font-bold leading-snug text-white">{r.ebook.visualTitle}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <Tag>{r.ebook.tag}</Tag>
                <span className="text-[11px] font-medium tracking-wider text-[#888]">{r.ebook.readTime}</span>
              </div>
              <ArticleLink title={r.ebook.title} className="mt-3 block text-[17px]" />
              <p className="mt-2 text-[14px] leading-[1.6] text-[#555]">{r.ebook.desc}</p>
            </article>

            <article className="group cursor-pointer">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0a1628] p-4">
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-wider text-white/50">
                  <span>{r.webinar.label1}</span><span>·</span><span>{r.webinar.label2}</span>
                </div>
                <p className="mt-4 whitespace-pre-line text-[12px] font-bold leading-snug text-white/90">{r.webinar.visualTitle}</p>
              </div>
              <div className="mt-4"><Tag>{r.webinar.tag}</Tag></div>
              <ArticleLink title={r.webinar.title} className="mt-3 block text-[17px]" />
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
