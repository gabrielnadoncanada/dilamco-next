import type { PageTemplateData } from "@/features/page-builder";
import type { AppLocale } from "@/i18n/routing";
import { agrandissementMaisonPage } from "./agrandissement-de-maison";
import { renovationApresSinistrePage } from "./apres-sinistre";
import { renovationCommercialPage } from "./commercial";
import { renovationCuisinePage } from "./cuisine";
import { renovationDrainFondationPage } from "./drain-francais-fondation";
import { renovationPlancherPage } from "./plancher";
import { renovationPortesFenetresPage } from "./portes-et-fenetres";
import { renovationSalleDeBainPage } from "./salle-de-bain";
import { renovationSousSolPage } from "./sous-sol";
import { renovationToiturePage } from "./toiture";
import { agrandissementMaisonPageEn } from "./agrandissement-de-maison.en";
import { renovationApresSinistrePageEn } from "./apres-sinistre.en";
import { renovationCommercialPageEn } from "./commercial.en";
import { renovationCuisinePageEn } from "./cuisine.en";
import { renovationDrainFondationPageEn } from "./drain-francais-fondation.en";
import { renovationPlancherPageEn } from "./plancher.en";
import { renovationPortesFenetresPageEn } from "./portes-et-fenetres.en";
import { renovationSalleDeBainPageEn } from "./salle-de-bain.en";
import { renovationSousSolPageEn } from "./sous-sol.en";
import { renovationToiturePageEn } from "./toiture.en";

const renovationPages = {
  cuisine: renovationCuisinePage,
  "salle-de-bain": renovationSalleDeBainPage,
  "sous-sol": renovationSousSolPage,
  plancher: renovationPlancherPage,
  "agrandissement-de-maison": agrandissementMaisonPage,
  "apres-sinistre": renovationApresSinistrePage,
  "portes-et-fenetres": renovationPortesFenetresPage,
  toiture: renovationToiturePage,
  "drain-francais-fondation": renovationDrainFondationPage,
  commercial: renovationCommercialPage,
};

const renovationPagesEn: Partial<
  Record<keyof typeof renovationPages, PageTemplateData>
> = {
  cuisine: renovationCuisinePageEn,
  "salle-de-bain": renovationSalleDeBainPageEn,
  "sous-sol": renovationSousSolPageEn,
  plancher: renovationPlancherPageEn,
  "agrandissement-de-maison": agrandissementMaisonPageEn,
  "apres-sinistre": renovationApresSinistrePageEn,
  "portes-et-fenetres": renovationPortesFenetresPageEn,
  toiture: renovationToiturePageEn,
  "drain-francais-fondation": renovationDrainFondationPageEn,
  commercial: renovationCommercialPageEn,
};

export const PUBLIC_RENOVATION_PAGE_TYPES = Object.keys(renovationPages);

export function getRenovationPageByType(type: string, locale: AppLocale = "fr") {
  const key = type as keyof typeof renovationPages;
  if (locale === "en")
    return renovationPagesEn[key] ?? renovationPages[key] ?? null;
  return renovationPages[key] ?? null;
}
