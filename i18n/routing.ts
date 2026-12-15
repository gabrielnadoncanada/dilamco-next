import { defineRouting } from "next-intl/routing";
import { RENOVATION_EN, ZONE_EN, CASE_EN, BLOG_SLUG_EN } from "@/seo/i18n-path";

// Pathnames explicites par type de rénovation : le slug est traduit
// (/services/renovation/cuisine -> /en/services/renovation/kitchen).
const renovationPathnames = Object.fromEntries(
  Object.entries(RENOVATION_EN).map(([fr, en]) => [
    `/services/renovation/${fr}`,
    { fr: `/services/renovation/${fr}`, en: `/services/renovation/${en}` },
  ]),
);

// Pathnames explicites par zone desservie (/zones/laval -> /en/areas/laval).
// Slug de ville identique FR/EN ; seul le 1er segment se traduit.
const zonePathnames = Object.fromEntries(
  Object.entries(ZONE_EN).map(([fr, en]) => [
    `/zones/${fr}`,
    { fr: `/zones/${fr}`, en: `/areas/${en}` },
  ]),
);

// Pathnames explicites par article (/blogue/<slug FR> -> /en/blog/<slug EN>).
// Énumérés depuis seo/blog-slugs.json : next-intl ne traduit pas un [slug].
const blogPathnames = Object.fromEntries(
  Object.entries(BLOG_SLUG_EN).map(([fr, en]) => [
    `/blogue/${fr}`,
    { fr: `/blogue/${fr}`, en: `/blog/${en}` },
  ]),
);

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  // FR à la racine (aucun /fr/), EN sous /en. Conforme Loi 96 + zéro
  // régression sur les URLs FR existantes.
  localePrefix: "as-needed",
  // On ne redirige JAMAIS automatiquement selon la langue du navigateur :
  // un visiteur anglophone sur une URL FR garde l'URL FR canonique.
  localeDetection: false,
  // Pas de header HTTP `Link` hreflang (next-intl l'émet en codes "fr"/"en",
  // incohérents avec le hreflang HTML + sitemap en "fr-CA"/"en-CA").
  // Le hreflang est porté par les balises <link> du <head> et le sitemap.
  alternateLinks: false,
  // URLs localisées : clé = pathname interne (= structure de dossiers, FR),
  // valeur = URL externe par locale. FR identique (zéro régression), EN traduit.
  // Les valeurs de segments dynamiques (cuisine, slug…) passent telles quelles.
  pathnames: {
    "/": "/",
    "/projets": { fr: "/projets", en: "/projects" },
    "/services": "/services",
    "/services/renovation": {
      fr: "/services/renovation",
      en: "/services/renovation",
    },
    ...renovationPathnames,
    "/zones": { fr: "/zones", en: "/areas" },
    ...zonePathnames,
    "/a-propos": { fr: "/a-propos", en: "/about" },
    "/contact": "/contact",
    "/processus": { fr: "/processus", en: "/process" },
    "/blogue": { fr: "/blogue", en: "/blog" },
    ...blogPathnames,
    ...Object.fromEntries(Object.entries(CASE_EN).map(([fr,en])=>[`/chantiers/${fr}`,{fr:`/chantiers/${fr}`,en:`/case-studies/${en}`}])),
    "/politique-de-confidentialite": {
      fr: "/politique-de-confidentialite",
      en: "/privacy-policy",
    },
    "/conditions-dutilisation": {
      fr: "/conditions-dutilisation",
      en: "/terms-of-use",
    },
    "/landing": "/landing",
    "/landing/construction": "/landing/construction",
  },
});

export type AppLocale = (typeof routing.locales)[number];
