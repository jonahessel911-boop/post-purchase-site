"use client";

import { ProductPageTemplate } from "@/components/airship/product-page-template";
import { useLanguage } from "@/contexts/language-context";
import { getLocalizedPlatformPage } from "@/lib/i18n/get-page";

export function PlatformPageClient({ slug }: { slug: string }) {
  const { locale } = useLanguage();
  const page = getLocalizedPlatformPage(slug, locale);
  if (!page) return null;
  return <ProductPageTemplate page={page} basePath="platform" />;
}
