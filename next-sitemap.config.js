const CASE_EN = require("./seo/site-slugs.json");
/** @type {import('next-sitemap').IConfig} */
const SITE = "https://dilamco.com";

// Retire le préfixe de locale d'un chemin de build.
// "/fr" -> { locale:"fr", slug:"/" } ; "/en/a-propos" -> { locale:"en", slug:"/a-propos" }
function splitLocale(path) {
  if (path === "/fr" || path === "/en") return { locale: path.slice(1), slug: "/" };
  const m = path.match(/^\/(fr|en)(\/.*)$/);
  if (m) return { locale: m[1], slug: m[2] };
  return { locale: "fr", slug: path };
}

// Traduction des segments pour l'EN (synchronisé avec i18n/routing.ts).
const EN_SEGMENT = {
  blogue: "blog",
  projets: "projects",
  chantiers: "case-studies",
  "a-propos": "about",
  processus: "process",
  "politique-de-confidentialite": "privacy-policy",
  "conditions-dutilisation": "terms-of-use",
  zones: "areas",
};
const RENOVATION_EN = {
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
// Villes : identiques FR/EN sauf rive-sud (synchronisé avec seo/i18n-path.ts).
const ZONE_EN = { "rive-sud": "south-shore" };
// Slugs d'articles traduits : lus dans la source unique (pas de copie à la main).
// eslint-disable-next-line @typescript-eslint/no-require-imports -- config CommonJS
const BLOG_SLUG_EN = require("./seo/blog-slugs.json");

// FR à la racine (jamais /fr), EN sous /en avec segments et slugs traduits.
function localizedUrl(slug, locale) {
  if (locale !== "en") return `${SITE}${slug === "/" ? "" : slug}`;
  if (slug === "/") return `${SITE}/en`;
  const segs = slug.replace(/^\/+/, "").split("/");
  const head = segs[0];
  if (head === "services" && segs[1] === "renovation" && segs[2]) {
    segs[2] = RENOVATION_EN[segs[2]] ?? segs[2];
  }
  if (head === "zones" && segs[1]) {
    segs[1] = ZONE_EN[segs[1]] ?? segs[1];
  }
  if (head === "chantiers" && segs[1]) segs[1] = CASE_EN[segs[1]] ?? segs[1];
  if (head === "blogue" && segs[1]) {
    segs[1] = BLOG_SLUG_EN[segs[1]] ?? segs[1];
  }
  segs[0] = EN_SEGMENT[head] ?? head;
  return `${SITE}/en/${segs.join("/")}`;
}

const contentDates = require("./lib/seo/content-dates.json");

module.exports = {
  autoLastmod: false,
  siteUrl: SITE,
  generateRobotsTxt: true,
  sitemapSize: 7000,

  exclude: [
    "/api/*",
    "/admin/*",
    "*/landing",
    "*/landing/*",
    "/_next/*",
    "/page-builder",
    "**/opengraph-image",
    "**/opengraph-image/*",
  ],

  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },

  transform: async (config, path) => {
    if (
      path.includes("/opengraph-image") ||
      path.includes("/api/") ||
      path.includes("/admin/") ||
      path.startsWith("/_next/")
    ) {
      return null;
    }

    const { locale, slug } = splitLocale(path);

    // Landings : noindex, hors sitemap (toutes locales).
    if (slug === "/landing" || slug.startsWith("/landing/")) return null;

    let priority = 0.7;
    let changefreq = "weekly";
    if (slug === "/") {
      priority = 1.0;
    } else if (slug.startsWith("/services/")) {
      priority = 0.85;
      changefreq = "monthly";
    } else if (slug.startsWith("/zones/")) {
      priority = 0.85;
      changefreq = "monthly";
    } else if (slug === "/services" || slug === "/zones") {
      priority = 0.8;
    } else if (slug === "/projets") {
      priority = 0.75;
    } else if (slug.startsWith("/blogue/")) {
      priority = 0.6;
      changefreq = "monthly";
    } else if (slug === "/blogue") {
      priority = 0.6;
    }

    // EN = secondaire : légère décote de priorité.
    if (locale === "en") priority = Math.max(0.3, priority - 0.1);

    return {
      loc: localizedUrl(slug, locale),
      changefreq,
      priority,
      lastmod: contentDates[slug],
      alternateRefs: [
        {
          href: localizedUrl(slug, "fr"),
          hreflang: "fr-CA",
          hrefIsAbsolute: true,
        },
        {
          href: localizedUrl(slug, "en"),
          hreflang: "en-CA",
          hrefIsAbsolute: true,
        },
        {
          href: localizedUrl(slug, "fr"),
          hreflang: "x-default",
          hrefIsAbsolute: true,
        },
      ],
    };
  },
};
