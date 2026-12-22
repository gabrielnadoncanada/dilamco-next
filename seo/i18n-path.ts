import siteSlugs from "./site-slugs.json";
export const CASE_EN: Record<string, string> = siteSlugs;
import blogSlugs from "./blog-slugs.json";

// Source unique de vérité pour la traduction des segments d'URL (FR interne -> EN externe).
// Doit rester synchronisée avec les pathnames de i18n/routing.ts.
// Seul le PREMIER segment se traduit ; les valeurs dynamiques (cuisine, slug…) passent.
const EN_SEGMENT: Record<string, string> = {
  blogue: "blog",
  projets: "projects",
  chantiers: "case-studies",
  "a-propos": "about",
  processus: "process",
  "politique-de-confidentialite": "privacy-policy",
  "conditions-dutilisation": "terms-of-use",
  zones: "areas",
};

// Valeurs de type de rénovation traduites (interne FR -> externe EN). Enum borné (10).
export const RENOVATION_EN: Record<string, string> = {
  cuisine: "kitchen",
  "salle-de-bain": "bathroom",
  "sous-sol": "basement",
  plancher: "flooring",
  "agrandissement-de-maison": "home-extension",
  "apres-sinistre": "water-damage",
  "portes-et-fenetres": "windows-and-doors",
  toiture: "roofing",
  commercial: "commercial",
  "drain-francais-fondation": "french-drain-foundation",
};

// Zones desservies (pages géo SEO local, /zones/<ville> -> /en/areas/<city>).
// Slug de ville identique FR/EN, sauf rive-sud -> south-shore. La map borne
// l'énumération pour routing/AppLink et DOIT rester synchronisée avec
// data/page-builder/zone-pages, next-sitemap.config.js et
// scripts/generate-image-sitemap.mjs. Enum borné (14).
export const ZONE_EN: Record<string, string> = {
  "pierrefonds-roxboro": "pierrefonds-roxboro",
  "dollard-des-ormeaux": "dollard-des-ormeaux",
  kirkland: "kirkland",
  "pointe-claire": "pointe-claire",
  beaconsfield: "beaconsfield",
  dorval: "dorval",
  "ile-bizard-sainte-genevieve": "ile-bizard-sainte-genevieve",
  "saint-laurent": "saint-laurent",
  laval: "laval",
  "vaudreuil-dorion": "vaudreuil-dorion",
  "rive-sud": "south-shore",
  montreal: "montreal",
  "saint-lazare": "saint-lazare",
  "ahuntsic-cartierville": "ahuntsic-cartierville",
};

// Articles du blogue (/blogue/<slug FR> -> /en/blog/<slug EN>). La map vit
// dans seo/blog-slugs.json pour que next-sitemap.config.js et
// scripts/generate-image-sitemap.mjs la lisent telle quelle : publier un
// article n'exige qu'une ligne ici, jamais une copie à la main.
export const BLOG_SLUG_EN: Record<string, string> = blogSlugs;

/**
 * Convertit un chemin interne (ex. "/services/renovation/cuisine") en URL
 * externe localisée. FR : inchangé (racine). EN : segments traduits + /en.
 */
export function localizePath(path: string, locale: "fr" | "en"): string {
  if (locale === "fr") return path;
  if (!path || path === "/") return "/en";
  const segs = path.replace(/^\/+/, "").split("/");
  const head = segs[0];
  // Traduit le type de rénovation (3e segment) sous /services/renovation.
  if (head === "services" && segs[1] === "renovation" && segs[2]) {
    segs[2] = RENOVATION_EN[segs[2]] ?? segs[2];
  }
  // Traduit la ville (2e segment) sous /zones (rive-sud -> south-shore).
  if (head === "zones" && segs[1]) {
    segs[1] = ZONE_EN[segs[1]] ?? segs[1];
  }
  // Traduit le slug d'article (2e segment) sous /blogue.
  if (head === "chantiers" && segs[1]) segs[1] = CASE_EN[segs[1]] ?? segs[1];
  if (head === "blogue" && segs[1]) {
    segs[1] = BLOG_SLUG_EN[segs[1]] ?? segs[1];
  }
  segs[0] = EN_SEGMENT[head] ?? head;
  return `/en/${segs.join("/")}`;
}
