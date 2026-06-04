import type { ProductPage } from "@/lib/pages/types";
import type { Locale } from "./types";
import { getPlatformPage } from "@/lib/pages/platform-pages";
import { getSolutionPage } from "@/lib/pages/solution-pages";
import { nlPlatformPages, nlSolutionPages } from "./pages-nl";

export function getLocalizedPlatformPage(
  slug: string,
  locale: Locale
): ProductPage | undefined {
  const base = getPlatformPage(slug);
  if (!base) return undefined;
  if (locale === "nl" && nlPlatformPages[slug]) {
    return { ...base, ...nlPlatformPages[slug] };
  }
  return base;
}

export function getLocalizedSolutionPage(
  slug: string,
  locale: Locale
): ProductPage | undefined {
  const base = getSolutionPage(slug);
  if (!base) return undefined;
  if (locale === "nl" && nlSolutionPages[slug]) {
    return { ...base, ...nlSolutionPages[slug] };
  }
  return base;
}

export function navTitle(
  t: { navTitles: Record<string, string> },
  href: string,
  fallback: string
) {
  return t.navTitles[href] ?? fallback;
}
