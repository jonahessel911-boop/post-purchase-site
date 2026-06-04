"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export function EnterpriseHero({
  eyebrow,
  headline,
  subheadline,
  visual,
}: {
  eyebrow: string;
  headline: string;
  subheadline: string;
  visual?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-32 lg:pb-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(91,71,251,0.08),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={cn("grid items-center gap-16", visual && "lg:grid-cols-2")}>
          <div className={cn(!visual && "mx-auto max-w-4xl text-center")}>
            <p className="mb-6 text-[13px] font-semibold uppercase tracking-[0.2em] text-accent">
              {eyebrow}
            </p>
            <h1 className="text-display">{headline}</h1>
            <p className={cn("text-subhead mt-8 max-w-xl", !visual && "mx-auto")}>
              {subheadline}
            </p>
            <div className={cn("mt-10 flex flex-col gap-4 sm:flex-row", !visual && "justify-center")}>
              <Button href="/contact" className="px-8 py-3.5 text-[15px]">
                Get Started
              </Button>
              <Button variant="secondary" href="/contact" className="px-8 py-3.5 text-[15px]">
                Book Demo
              </Button>
            </div>
          </div>
          {visual && <div>{visual}</div>}
        </div>
      </div>
    </section>
  );
}

export function StorySection({
  eyebrow,
  title,
  description,
  visual,
  reversed,
  dark,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  visual: ReactNode;
  reversed?: boolean;
  dark?: boolean;
}) {
  return (
    <section className={cn("section-padding", dark && "bg-card")}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "grid items-center gap-12 lg:grid-cols-2 lg:gap-20",
            reversed && "lg:[direction:rtl]"
          )}
        >
          <div className={cn(reversed && "lg:[direction:ltr]")}>
            {eyebrow && (
              <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-accent">
                {eyebrow}
              </p>
            )}
            <h2 className="text-headline">{title}</h2>
            <p className="text-subhead mt-6">{description}</p>
          </div>
          <div className={cn(reversed && "lg:[direction:ltr]")}>{visual}</div>
        </div>
      </div>
    </section>
  );
}

export function OutcomeGrid({
  outcomes,
}: {
  outcomes: { metric: string; label: string; description: string }[];
}) {
  return (
    <section className="section-padding border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-accent">
            Outcomes
          </p>
          <h2 className="text-headline">Measurable revenue impact</h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {outcomes.map((outcome) => (
            <div
              key={outcome.label}
              className="rounded-[24px] border border-border bg-card p-8 text-center"
            >
              <p className="font-mono text-4xl font-bold tracking-tight text-accent sm:text-5xl">
                {outcome.metric}
              </p>
              <p className="mt-3 text-lg font-bold">{outcome.label}</p>
              <p className="mt-2 text-sm text-muted">{outcome.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CaseStudy({
  company,
  industry,
  quote,
  results,
}: {
  company: string;
  industry: string;
  quote: string;
  results: { metric: string; label: string }[];
}) {
  return (
    <section className="section-padding bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-border bg-background p-8 sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-accent">
                Case study
              </p>
              <h3 className="mt-4 text-2xl font-bold sm:text-3xl">{company}</h3>
              <p className="mt-1 text-sm text-muted">{industry}</p>
              <blockquote className="mt-8 text-lg leading-relaxed text-foreground sm:text-xl">
                &ldquo;{quote}&rdquo;
              </blockquote>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {results.map((r) => (
                <div
                  key={r.label}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <p className="font-mono text-3xl font-bold text-accent">{r.metric}</p>
                  <p className="mt-2 text-sm font-medium text-muted">{r.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProductCTA({ title }: { title: string }) {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-headline">{title}</h2>
        <p className="text-subhead mt-6">
          Join the network powering post-purchase monetization at scale.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Get Started
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl border border-border px-8 py-3.5 text-sm font-semibold transition-colors hover:border-accent/30"
          >
            Book a Demo
          </Link>
        </div>
      </div>
    </section>
  );
}
