import type { PageTemplateData } from "@/features/page-builder";
import type { AppLocale } from "@/i18n/routing";

// --- Sources FR (existantes) ---
import { page as home } from "./home";
import { page as aPropos } from "./a-propos";
import { page as contact } from "./contact";
import { page as processus } from "./processus";
import { page as projets } from "./projets";
import { page as services } from "./services";
import { page as zones } from "./zones";
import { page as blogue } from "./blogue";
import { renovationPage as servicesRenovation } from "@/data/page-builder/service-pages/renovation";

// --- Traductions EN ---
import { pageEn as homeEn } from "./home.en";
import { pageEn as aProposEn } from "./a-propos.en";
import { pageEn as contactEn } from "./contact.en";
import { pageEn as processusEn } from "./processus.en";
import { pageEn as projetsEn } from "./projets.en";
import { pageEn as servicesEn } from "./services.en";
import { pageEn as zonesEn } from "./zones.en";
import { pageEn as blogueEn } from "./blogue.en";
import { renovationPageEn as servicesRenovationEn } from "@/data/page-builder/service-pages/renovation.en";

const fr = {
  home,
  "a-propos": aPropos,
  contact,
  processus,
  projets,
  services,
  zones,
  blogue,
  "services-renovation": servicesRenovation,
} satisfies Record<string, PageTemplateData>;

const en: Partial<Record<keyof typeof fr, PageTemplateData>> = {
  home: homeEn,
  "a-propos": aProposEn,
  contact: contactEn,
  processus: processusEn,
  projets: projetsEn,
  services: servicesEn,
  zones: zonesEn,
  blogue: blogueEn,
  "services-renovation": servicesRenovationEn,
};

export type StaticPageKey = keyof typeof fr;

export function getStaticPage(
  key: StaticPageKey,
  locale: AppLocale = "fr",
): PageTemplateData {
  if (locale === "en") return en[key] ?? fr[key];
  return fr[key];
}
