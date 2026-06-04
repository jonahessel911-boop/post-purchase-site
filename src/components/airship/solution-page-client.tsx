"use client";

import { ProductPageTemplate } from "@/components/airship/product-page-template";
import { useLanguage } from "@/contexts/language-context";
import { getLocalizedSolutionPage } from "@/lib/i18n/get-page";

export function SolutionPageClient({ slug }: { slug: string }) {
  const { locale } = useLanguage();
  const page = getLocalizedSolutionPage(slug, locale);
  if (!page) return null;
  return <ProductPageTemplate page={page} basePath="solutions" />;
}
