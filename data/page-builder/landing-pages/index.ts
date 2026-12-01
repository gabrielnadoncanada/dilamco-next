import type { PageTemplateData } from "@/features/page-builder";
import type { AppLocale } from "@/i18n/routing";

import { page as construction } from "./construction";
import { pageEn as constructionEn } from "./construction.en";

// Pages d'atterrissage (trafic payant) : gabarit `landing`, toujours noindex
// et hors sitemap. Une entrée par chemin sous /landing.
const fr = {
  construction,
} satisfies Record<string, PageTemplateData>;

const en: Record<keyof typeof fr, PageTemplateData> = {
  construction: constructionEn,
};

export type LandingPageKey = keyof typeof fr;

export const LANDING_PAGE_KEYS = Object.keys(fr) as LandingPageKey[];

export function getLandingPage(
  key: LandingPageKey,
  locale: AppLocale = "fr",
): PageTemplateData {
  return locale === "en" ? en[key] : fr[key];
}
