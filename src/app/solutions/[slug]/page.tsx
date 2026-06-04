import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionPageClient } from "@/components/airship/solution-page-client";
import { BRAND } from "@/lib/brand";
import {
  getSolutionPage,
  getSolutionSlugs,
} from "@/lib/pages/solution-pages";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getSolutionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getSolutionPage(slug);
  if (!page) return { title: BRAND };

  return {
    title: `${page.title} — ${BRAND}`,
    description: page.description,
  };
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const page = getSolutionPage(slug);
  if (!page) notFound();

  return <SolutionPageClient slug={slug} />;
}
