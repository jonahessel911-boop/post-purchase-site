import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlatformPageClient } from "@/components/airship/platform-page-client";
import { BRAND } from "@/lib/brand";
import {
  getPlatformPage,
  getPlatformSlugs,
} from "@/lib/pages/platform-pages";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getPlatformSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPlatformPage(slug);
  if (!page) return { title: BRAND };

  return {
    title: `${page.title} — ${BRAND}`,
    description: page.description,
  };
}

export default async function PlatformPage({ params }: Props) {
  const { slug } = await params;
  const page = getPlatformPage(slug);
  if (!page) notFound();

  return <PlatformPageClient slug={slug} />;
}
