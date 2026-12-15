import { SITE } from "./site";

export type JsonLd = Record<string, unknown>;

const ORG_ID = `${SITE.url}/#organization`;
const LOCALBUSINESS_ID = `${SITE.url}/#localbusiness`;

const BCP47 = { fr: "fr-CA", en: "en-CA" } as const;
type SchemaLocale = keyof typeof BCP47;

/**
 * JSON-LD ImageObject pour le SEO Google Images. `src` doit être un chemin
 * absolu de l'app (ex. "/images/...") — converti en URL absolue.
 */
export function imageObjectJsonLd(args: {
  src: string;
  caption?: string;
  pageUrl?: string;
  representativeOfPage?: boolean;
}): JsonLd {
  const contentUrl = args.src.startsWith("http")
    ? args.src
    : `${SITE.url}${args.src}`;
  const ext = contentUrl.split("?")[0].split(".").pop()?.toLowerCase();
  const encodingFormat =
    ext === "webp"
      ? "image/webp"
      : ext === "avif"
        ? "image/avif"
        : ext === "png"
          ? "image/png"
          : ext === "jpg" || ext === "jpeg"
            ? "image/jpeg"
            : undefined;
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl,
    url: contentUrl,
    creator: { "@type": "Organization", "@id": ORG_ID },
    creditText: SITE.name,
  };
  if (encodingFormat) data.encodingFormat = encodingFormat;
  if (args.caption) {
    data.caption = args.caption;
    data.name = args.caption;
    data.description = args.caption;
  }
  if (args.pageUrl) data.isPartOf = args.pageUrl;
  if (args.representativeOfPage) data.representativeOfPage = true;
  return data;
}

// Répondant de la licence RBQ, déclaré comme personne rattachée à l'entreprise
// (même @id que l'auteur des articles du blogue).
function principalJsonLd(locale?: SchemaLocale): JsonLd {
  return {
    "@type": "Person",
    "@id": `${SITE.url}/#principal`,
    name: SITE.principal.name,
    jobTitle: SITE.principal.jobTitle[locale ?? "fr"],
    sameAs: [SITE.rbqRegistryUrl],
  };
}

export function organizationJsonLd(locale?: SchemaLocale): JsonLd {
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    alternateName: SITE.alternateName,
    url: SITE.url,
    legalName: SITE.legalName,
    foundingDate: SITE.foundingDate,
    // Logo en ImageObject (avec dimensions) recommandé pour le Knowledge Panel.
    logo: {
      "@type": "ImageObject",
      url: SITE.logo.url,
      width: SITE.logo.width,
      height: SITE.logo.height,
    },
    image: SITE.imageUrl,
    sameAs: SITE.sameAs,
    employee: principalJsonLd(locale),
  };

  if (locale) data.inLanguage = BCP47[locale];
  if (SITE.telephone) data.telephone = SITE.telephone;
  if (SITE.email) data.email = SITE.email;

  return data;
}

export function localBusinessJsonLd(locale?: SchemaLocale): JsonLd {
  const data: JsonLd = {
    "@context": "https://schema.org",
    // Entrepreneur général (GeneralContractor est un sous-type de
    // HomeAndConstructionBusiness ; les deux sont déclarés pour la résolution
    // d'entité GBP « Dilamco Construction »).
    "@type": ["GeneralContractor", "HomeAndConstructionBusiness"],
    "@id": LOCALBUSINESS_ID,
    name: SITE.name,
    alternateName: SITE.alternateName,
    legalName: SITE.legalName,
    foundingDate: SITE.foundingDate,
    url: SITE.url,
    image: SITE.imageUrl,
    logo: SITE.logo.url,
    priceRange: "$$$", // haut de gamme
    areaServed: SITE.areasServed.map((a) => ({ "@type": "Place", name: a })),
    // Licence RBQ : identifiant vérifiable (registre public) + accréditation.
    identifier: {
      "@type": "PropertyValue",
      propertyID: "RBQ",
      name: "Licence RBQ",
      value: SITE.rbqLicence,
      url: SITE.rbqRegistryUrl,
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `Licence d'entrepreneur RBQ ${SITE.rbqLicence}`,
      recognizedBy: {
        "@type": "GovernmentOrganization",
        name: "Régie du bâtiment du Québec",
        url: "https://www.rbq.gouv.qc.ca/",
      },
      url: SITE.rbqRegistryUrl,
    },
    knowsAbout: [
      "Rénovation résidentielle",
      "Entrepreneur général",
      "Rénovation de cuisine",
      "Rénovation de salle de bain",
      "Finition de sous-sol",
      "Agrandissement de maison",
      "Reconstruction après sinistre",
      "Réfection de toiture",
      "Remplacement de portes et fenêtres",
      "Rénovation commerciale",
    ],
    // sameAs dupliqué sur le LocalBusiness (Google recommande le cross-référencement GBP).
    sameAs: SITE.sameAs,
    employee: principalJsonLd(locale),
    // Coordonnées géo : requis pour le Local Pack / Knowledge Panel.
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    hasMap: SITE.mapUrl,
    // Heures d'ouverture structurées.
    openingHoursSpecification: SITE.openingHours.map((o) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: o.days,
      opens: o.opens,
      closes: o.closes,
    })),
  };

  if (locale) data.inLanguage = BCP47[locale];

  if (SITE.telephone) data.telephone = SITE.telephone;
  if (SITE.email) data.email = SITE.email;

  // Avis : aggregateRating + reviews affichés sur le site (cf. GoogleReviews).
  // NB : Google ne génère pas d'étoiles SERP pour les LocalBusiness self-serving,
  // mais le markup aide la résolution d'entité et la citation par les IA.
  if (SITE.reviews && SITE.reviews.reviewCount > 0) {
    data.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: SITE.reviews.ratingValue,
      reviewCount: SITE.reviews.reviewCount,
      bestRating: 5,
      worstRating: 1,
    };
    data.review = SITE.reviews.items.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      datePublished: r.datePublished,
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: r.body,
    }));
  }

  // Address only if you have real address data
  const addr = SITE.address;
  const hasAddress = !!addr.streetAddress || !!addr.postalCode;
  if (hasAddress) {
    data.address = {
      "@type": "PostalAddress",
      ...addr,
    };
  }

  return data;
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function faqJsonLd(items: Array<{ q: string; a: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: x.a,
      },
    })),
  };
}

/**
 * WebPage avec dateModified — signal de fraîcheur lisible par Google AI Mode et
 * les moteurs IA (contenu récent ~3× plus cité). `dateModified` provient de la
 * date du dernier commit du fichier de contenu (cf. lib/seo/content-dates).
 */
export function webPageJsonLd(args: {
  url: string;
  dateModified?: string;
  name?: string;
  description?: string;
  mainEntity?: { "@id": string };
  datePublished?: string;
  locale?: SchemaLocale;
}): JsonLd {
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${args.url}#webpage`,
    url: args.url,
    name: args.name,
    description: args.description,
    mainEntity: args.mainEntity,
    dateModified: args.dateModified,
    isPartOf: { "@id": `${SITE.url}/#website` },
    publisher: { "@id": ORG_ID },
  };
  if (args.datePublished) data.datePublished = args.datePublished;
  if (args.locale) data.inLanguage = BCP47[args.locale];
  return data;
}

/**
 * Article du blogue, signé par le répondant de la licence RBQ (Sean Diffley a
 * accepté de signer les articles le 2026-10-08) et publié par l'entreprise.
 */
export function blogPostingJsonLd(args: {
  url: string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  section?: string;
  wordCount?: number;
  citations?: { title: string; url: string }[];
  locale: SchemaLocale;
}): JsonLd {
  const image = args.image.startsWith("http") ? args.image : `${SITE.url}${args.image}`;
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${args.url}#article`,
    mainEntityOfPage: args.url,
    url: args.url,
    headline: args.headline,
    description: args.description,
    image: [image],
    datePublished: args.datePublished,
    dateModified: args.dateModified ?? args.datePublished,
    inLanguage: BCP47[args.locale],
    // Signé par le répondant de la licence (expertise vérifiable au registre RBQ).
    author: {
      "@type": "Person",
      "@id": `${SITE.url}/#principal`,
      name: SITE.principal.name,
      jobTitle: SITE.principal.jobTitle[args.locale],
      worksFor: { "@id": ORG_ID },
      url: `${SITE.url}${args.locale === "en" ? "/en/about" : "/a-propos"}`,
      sameAs: [SITE.rbqRegistryUrl],
    },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": `${SITE.url}/#website` },
  };
  if (args.section) data.articleSection = args.section;
  if (args.wordCount) data.wordCount = args.wordCount;
  if (args.citations?.length) {
    data.citation = args.citations.map((c) => ({
      "@type": "CreativeWork",
      name: c.title,
      url: c.url,
    }));
  }
  return data;
}

export function serviceJsonLd(args: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  areaServed?: string[];
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    // ✅ @id pour pouvoir référencer ce Service depuis d'autres nœuds.
    "@id": `${args.url}#service`,
    name: args.name,
    description: args.description,
    serviceType: args.serviceType,
    url: args.url,

    // ✅ provider = entité locale (LocalBusiness)
    provider: { "@id": LOCALBUSINESS_ID },

    // ✅ brand = entité corporate (Organization)
    brand: { "@id": ORG_ID },

    areaServed: (args.areaServed ?? SITE.areasServed).map((a) => ({
      "@type": "Place",
      name: a,
    })),

    // ✅ offers : signal de devis sur mesure (pas de prix fixe ; sur soumission).
    offers: {
      "@type": "Offer",
      priceCurrency: "CAD",
      availability: "https://schema.org/InStock",
      url: args.url,
      businessFunction: "http://purl.org/goodrelations/v1#Sell",
    },
  };
}

/**
 * WebSite + SearchAction (Sitelinks Searchbox) — renforce l'entité de marque
 * sur les requêtes "dilamco". Une seule instance, à rendre sur la home.
 */
export function websiteJsonLd(locale?: SchemaLocale): JsonLd {
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    publisher: { "@id": ORG_ID },
  };
  if (locale) data.inLanguage = BCP47[locale];
  return data;
}
