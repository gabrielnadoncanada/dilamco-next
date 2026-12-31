/** @type {import('next').NextConfig} */

const redirectRules = [
  // Boutique (caissons en stock) : redirigée vers Loranzi (loranzi.com) le
  // 2026-11-26. Voir lib/loranzi-redirects.ts, appliqué
  // par middleware.ts (une règle par produit : trop pour next.config).
  { source: "/landing/alto", destination: "/services/renovation" },

  // 2026-12-20 : la page « escalier avec rampe en verre » montrait en fait une
  // salle de bain (photo IMG_7243). Renommée selon ce que la photo montre.
  {
    source: "/chantiers/escalier-verre-vaudreuil-dorion",
    destination: "/chantiers/salle-de-bain-vaudreuil-dorion",
  },
  {
    source: "/en/case-studies/glass-railing-vaudreuil-dorion",
    destination: "/en/case-studies/bathroom-vaudreuil-dorion",
  },

  // Legacy language / home pages
  // NB: pas de règle "/en" -> "/" : /en est désormais la vraie home anglaise.
  { source: "/en/home", destination: "/en" },
  { source: "/fr", destination: "/" },
  { source: "/en/accueil-english", destination: "/en" },

  // Contact / about
  { source: "/en/contact-us", destination: "/en/contact" },
  { source: "/about-us", destination: "/a-propos" },
  { source: "/en/about-us", destination: "/en/about" },
  { source: "/en/about-us.aspx", destination: "/en/about" },
  { source: "/fr/a-propos", destination: "/a-propos" },

  // Récupération de backlinks — anciennes pages .aspx encore liées mais en 404.
  // Audit backlinks DataForSEO 2026-06-28 : ~68 backlinks pointaient vers ces
  // pages mortes (le jus de lien était perdu). 301 vers la page existante la
  // plus pertinente. (/fr/residentiel.aspx, /en/about-us.aspx, /en/residential
  // .aspx, /en/commercial.aspx sont déjà couverts plus bas/ailleurs.)
  { source: "/en/contact.aspx", destination: "/en/contact" },
  { source: "/fr/nous-joindre.aspx", destination: "/contact" },
  { source: "/en/faqs.aspx", destination: "/en/contact" },
  { source: "/fr/faqs.aspx", destination: "/contact" },
  { source: "/en/news.aspx", destination: "/en" },
  { source: "/fr/disaster-recovery.aspx", destination: "/services/renovation/apres-sinistre" },
  { source: "/fr/commercial.aspx", destination: "/services/renovation/commercial" },

  // Main projects / portfolio
  { source: "/projects", destination: "/projets" },
  { source: "/en/past-projects.aspx", destination: "/en/projects" },
  { source: "/fr/projets-accomplis.aspx", destination: "/projets" },

  // Project category: wardrobes / walk-ins
  {
    source: "/en/projects/category/wardrobes-and-walk-ins",
    destination: "/en/services/renovation",
  },
  {
    source: "/en/projects/category/wardrobes-and-walk-ins/feed",
    destination: "/en/services/renovation",
  },

  // Old project detail pages -> closest current hub
  {
    source: "/project/cuisine-contemporaine-laval",
    destination: "/projets",
  },
  {
    source: "/project/cuisine-lumineuse-et-fonctionnelle",
    destination: "/projets",
  },

  // Closets / cabinets
  {
    source: "/custom-cabinets-closets",
    destination: "/services/renovation",
  },
  {
    source: "/en/custom-cabinets-closets",
    destination: "/en/services/renovation",
  },
  {
    source: "/fr/armoires-placards-sur-mesure",
    destination: "/services/renovation",
  },

  // Residential renovation generic
  {
    source: "/fr/residentiel.aspx",
    destination: "/services/renovation",
  },
  {
    source: "/residential-construction-renovation",
    destination: "/services/renovation",
  },
  {
    source: "/en/residential-construction-renovation",
    destination: "/en/services/renovation",
  },
  {
    source: "/fr/construction-renovation-residentielle",
    destination: "/services/renovation",
  },
  {
    source: "/en/residential.aspx",
    destination: "/en/services/renovation",
  },

  // Residential sub-services
  {
    source: "/residential/home-extensions",
    destination: "/services/renovation/agrandissement-de-maison",
  },
  {
    source: "/fr/residentiel/rallonges-maison",
    destination: "/services/renovation/agrandissement-de-maison",
  },
  {
    source: "/residential/flooring-installation",
    destination: "/services/renovation/plancher",
  },
  {
    source: "/en/residential/flooring-installation",
    destination: "/en/services/renovation/flooring",
  },
  {
    source: "/fr/residentiel/installation-planchers",
    destination: "/services/renovation/plancher",
  },
  {
    source: "/residential/kitchen-bathroom-renovations",
    destination: "/services/renovation/cuisine",
  },
  {
    source: "/en/residential/kitchen-bathroom-renovations",
    destination: "/en/services/renovation/kitchen",
  },
  {
    source: "/fr/residentiel/renovations-cuisine-salle-de-bain",
    destination: "/services/renovation/salle-de-bain",
  },

  // Anciennes URLs EN avec slug FR -> nouveau slug EN traduit (cuisine->kitchen…)
  {
    source: "/en/services/renovation/cuisine",
    destination: "/en/services/renovation/kitchen",
  },
  {
    source: "/en/services/renovation/salle-de-bain",
    destination: "/en/services/renovation/bathroom",
  },
  {
    source: "/en/services/renovation/plancher",
    destination: "/en/services/renovation/flooring",
  },
  {
    source: "/en/services/renovation/agrandissement-de-maison",
    destination: "/en/services/renovation/home-extension",
  },

  // Doors / windows -> page portes et fenêtres
  {
    source: "/residential/doors-windows",
    destination: "/services/renovation/portes-et-fenetres",
  },
  {
    source: "/en/residential/doors-windows",
    destination: "/en/services/renovation/windows-and-doors",
  },
  {
    source: "/fr/residentiel/portes-fenetres",
    destination: "/services/renovation/portes-et-fenetres",
  },

  // Commercial
  {
    source: "/commercial-construction-renovation",
    destination: "/services/renovation/commercial",
  },
  {
    source: "/en/commercial-construction-renovation",
    destination: "/en/services/renovation/commercial",
  },
  {
    source: "/en/commercial.aspx",
    destination: "/en/services/renovation/commercial",
  },
  {
    source: "/fr/construction-renovation-commerciale",
    destination: "/services/renovation/commercial",
  },

  // Localized legacy path
  {
    source: "/montreal/residential-construction.aspx",
    destination: "/services/renovation",
  },

  {
    source: "/realisation/signature-bouleau/",
    destination: "/projets",
  },
  {
    source: "/realisation/blanc-urbain/",
    destination: "/projets",
  },
  {
    source: "/realisation/purete-doree/",
    destination: "/projets",
  },
  {
    source: "/realisations",
    destination: "/projets",
  },
  {
    source: "/realisations/feed",
    destination: "/projets",
  },
  // Vestige d'un ancien déploiement : le segment dynamique littéral "[type]"
  // a été crawlé par Google (GSC 404, juin 2026). Plus rien ne l'émet ; on
  // 301 vers le hub rénovation pour purger l'index plus vite qu'un 404.
  {
    source: "/services/renovation/\\[type\\]",
    destination: "/services/renovation",
  },
  {
    source: "/en/services/renovation/\\[type\\]",
    destination: "/en/services/renovation",
  },
  {
    source: "/spaces",
    destination: "/services/renovation",
  },
  {
    source: "/realisation/harmonie-blanche",
    destination: "/projets",
  },
  {
    source: "/realisation/elegance-classique",
    destination: "/projets",
  },
  {
    source: "/space/salles-de-bain",
    destination: "/services/renovation/salle-de-bain",
  },
  {
    source: "/space/garde-robes-et-walk-ins",
    destination: "/services/renovation",
  },
  // Anciennes catégories /space/* encore vues dans Search Console
  {
    source: "/space/cuisines",
    destination: "/services/renovation/cuisine",
  },
  {
    source: "/space/salles-de-lavage",
    destination: "/services/renovation",
  },
  // Anciennes pages boutique /collections (supprimées : remplacées par les
  // collections unifiées /armoires-cuisine, /vanites…) -> pilier cuisine.
  {
    source: "/boutique/collections",
    destination: "/boutique/armoires-cuisine",
  },
  {
    source: "/boutique/collections/:slug*",
    destination: "/boutique/armoires-cuisine",
  },
  {
    source: "/en/shop/collections",
    destination: "/en/shop/kitchen-cabinets",
  },
  {
    source: "/en/shop/collections/:slug*",
    destination: "/en/shop/kitchen-cabinets",
  },

  // Section armoires retirée le 2026-12-13 (repositionnement entrepreneur
  // général) : espaces, matériaux, design/fabrication/installation et fiches
  // projets « cuisine sur mesure » -> page de rénovation la plus proche.
  // Les règles précises passent avant les attrape-tout.
  // Ancienne URL EN non traduite, publiée dans le sitemap et le hreflang
  // jusqu'au 2026-12-13.
  { source: "/en/areas/rive-sud", destination: "/en/areas/south-shore" },
  { source: "/espaces", destination: "/services/renovation" },
  { source: "/espaces/cuisine", destination: "/services/renovation/cuisine" },
  {
    source: "/espaces/salle-de-bain",
    destination: "/services/renovation/salle-de-bain",
  },
  { source: "/espaces/sous-sol", destination: "/services/renovation/sous-sol" },
  {
    source: "/espaces/commercial",
    destination: "/services/renovation/commercial",
  },
  { source: "/espaces/:path*", destination: "/services/renovation" },
  { source: "/en/spaces", destination: "/en/services/renovation" },
  {
    source: "/en/spaces/kitchen",
    destination: "/en/services/renovation/kitchen",
  },
  {
    source: "/en/spaces/bathroom",
    destination: "/en/services/renovation/bathroom",
  },
  {
    source: "/en/spaces/basement",
    destination: "/en/services/renovation/basement",
  },
  {
    source: "/en/spaces/commercial",
    destination: "/en/services/renovation/commercial",
  },
  { source: "/en/spaces/:path*", destination: "/en/services/renovation" },
  { source: "/en/espaces/:path*", destination: "/en/services/renovation" },
  { source: "/materiaux", destination: "/services/renovation/cuisine" },
  { source: "/materiaux/:path*", destination: "/services/renovation/cuisine" },
  { source: "/en/materials", destination: "/en/services/renovation/kitchen" },
  {
    source: "/en/materials/:path*",
    destination: "/en/services/renovation/kitchen",
  },
  {
    source: "/services/:slug(design|fabrication|installation)",
    destination: "/services/renovation/cuisine",
  },
  {
    source: "/en/services/:slug(design|fabrication|installation)",
    destination: "/en/services/renovation/kitchen",
  },
  // Fiche « cuisine sur mesure Pierrefonds » : encore affichée par Google, elle
  // mène à la section cuisine de la zone (2026-12-22). La variante /fr a sa
  // propre règle pour éviter deux redirections de suite.
  {
    source: "/projets/cuisine/cuisine-sur-mesure-pierrefonds",
    destination: "/zones/pierrefonds-roxboro",
  },
  {
    source: "/fr/projets/cuisine/cuisine-sur-mesure-pierrefonds",
    destination: "/zones/pierrefonds-roxboro",
  },
  {
    source: "/en/projects/kitchen/custom-kitchen-pierrefonds",
    destination: "/en/areas/pierrefonds-roxboro",
  },
  // Fiche « vanité sur mesure Laval » : même cas, vers la section salle de bain
  // de la zone (2026-12-30).
  {
    source: "/projets/salle-de-bain/vanite-sur-mesure-laval",
    destination: "/zones/laval",
  },
  {
    source: "/fr/projets/salle-de-bain/vanite-sur-mesure-laval",
    destination: "/zones/laval",
  },
  {
    source: "/en/projects/bathroom/custom-vanity-laval",
    destination: "/en/areas/laval",
  },
  // Fiche « cuisine sur mesure Plateau-Mont-Royal » : même cas, vers la section
  // cuisine de la zone Montréal (2026-12-31). L'ancien slug EN en français a sa
  // propre règle.
  {
    source: "/projets/cuisine/cuisine-sur-mesure-plateau-mont-royal",
    destination: "/zones/montreal",
  },
  {
    source: "/fr/projets/cuisine/cuisine-sur-mesure-plateau-mont-royal",
    destination: "/zones/montreal",
  },
  {
    source: "/en/projects/kitchen/custom-kitchen-plateau-mont-royal",
    destination: "/en/areas/montreal",
  },
  {
    source: "/en/projects/kitchen/cuisine-sur-mesure-plateau-mont-royal",
    destination: "/en/areas/montreal",
  },
  { source: "/projets/cuisine/:path*", destination: "/services/renovation/cuisine" },
  {
    source: "/projets/salle-de-bain/:path*",
    destination: "/services/renovation/salle-de-bain",
  },
  {
    source: "/projets/commercial/:path*",
    destination: "/services/renovation/commercial",
  },
  { source: "/projets/:path+", destination: "/projets" },
  {
    source: "/en/projects/kitchen/:path*",
    destination: "/en/services/renovation/kitchen",
  },
  {
    source: "/en/projects/bathroom/:path*",
    destination: "/en/services/renovation/bathroom",
  },
  {
    source: "/en/projects/commercial/:path*",
    destination: "/en/services/renovation/commercial",
  },
  {
    source: "/en/projects/:path+",
    destination: "/en/projects",
  },

  // Filet de sécurité : toute ancienne fiche /realisation/* -> hub projets
  // (couvre chene-moderne et tout slug non listé explicitement)
  {
    source: "/realisation/:slug*",
    destination: "/projets",
  },
  {
    source: '/wp-content/uploads/2025/09/Outlook-A-close-up.png',
    destination: '/images/Outlook-A-close-up.png',
  },
];

function expandRedirects(rules: typeof redirectRules) {
  const expanded = [];

  for (const rule of rules) {
    expanded.push({
      source: rule.source,
      destination: rule.destination,
      permanent: true,
    });

    if (rule.source !== "/" && !rule.source.endsWith("/")) {
      expanded.push({
        source: `${rule.source}/`,
        destination: rule.destination,
        permanent: true,
      });
    }
  }

  return expanded;
}

// Headers de sécurité appliqués à toutes les routes.
// NB : pas de Content-Security-Policy stricte ici (risque de casser GTM/GA/Vercel) ;
// à traiter dans une passe dédiée avec nonce. HSTS complété (includeSubDomains + preload).
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig = {
  // L'API PostHog exige les barres obliques finales (/ingest/e/) : on coupe la
  // redirection automatique de Next et on la refait dans middleware.ts pour
  // toutes les autres routes.
  skipTrailingSlashRedirect: true,
  // Pièces jointes du formulaire de contact (lib/contact-files.ts) : 1 Mo par
  // défaut, relevé au plafond des fonctions Vercel (4,5 Mo).
  experimental: {
    serverActions: {
      bodySizeLimit: "4.5mb",
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Proxy PostHog sur notre domaine (contourne les bloqueurs de pub).
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/array/:path*",
        destination: "https://us-assets.i.posthog.com/array/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
  images: {
    // BYPASS de l'Image Optimization Vercel (quota payant → 402
    // OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED qui cassait toutes les images).
    // `next/image` sert désormais les fichiers tels quels (déjà en WebP). Les
    // options ci-dessous (formats/cache/patterns) deviennent inertes tant que
    // `unoptimized` est vrai ; gardées pour réactivation si on change de loader.
    unoptimized: true,
    // AVIF d'abord (≈20-30 % plus léger que WebP), WebP en repli — le
    // navigateur ne reçoit jamais le PNG/JPG source.
    formats: ["image/avif", "image/webp"],
    // Les renders catalogue sont immuables (régénérés sous le même nom
    // seulement si le produit change) : cache CDN/navigateur 1 an.
    minimumCacheTTL: 31536000,
    // Next 16 refuse par défaut les images locales avec query string. Les
    // renders catalogue portent un cache-buster `?v=<hash>` (voir
    // lib/shop/render-manifest.json) : on autorise explicitement ces chemins
    // locaux, query comprise.
    localPatterns: [
      { pathname: "/assets/**", search: "" },
      { pathname: "/assets/products/renders/**" },
      { pathname: "/images/**" },
    ],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },

  async redirects() {
    return [
      // Canonicalisation : force www.dilamco.com -> dilamco.com (non-www, https)
      // 308 permanent. Redondant avec le réglage "primary domain" de Vercel,
      // mais garde le fix dans le repo et le rend résilient si le dashboard change.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.dilamco.com" }],
        destination: "https://dilamco.com/:path*",
        permanent: true,
      },
      // Site frère retiré : entrepreneurgeneralmontreal.com fondu dans dilamco.
      // Audit backlinks 2026-06-28 : il portait 146 liens de navigation sitewide
      // (concentration anormale) sans valeur propre (36 backlinks, spam score 50).
      // Tout le domaine -> home dilamco (301). S'active dès que le domaine (apex +
      // www) est rattaché au projet dilamco-next sur Vercel — le DNS pointe déjà
      // vers Vercel, donc aucune modif DNS requise. Pas de :path* : on envoie tout
      // vers la home pour éviter de créer des 404 (les chemins ne correspondent pas).
      {
        source: "/:path*",
        has: [{ type: "host", value: "entrepreneurgeneralmontreal.com" }],
        destination: "https://dilamco.com/",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.entrepreneurgeneralmontreal.com" }],
        destination: "https://dilamco.com/",
        permanent: true,
      },
      // Lien court à donner aux clients (courriel, facture, carte d'affaires) :
      // ouvre la fenêtre « Rédiger un avis » de la fiche Google Dilamco
      // Construction. Temporaire (307) : le lien Google peut changer.
      {
        source: "/avis",
        destination: "https://g.page/r/CSNoRO8NxEUQEBM/review",
        permanent: false,
      },
      {
        source: "/en/review",
        destination: "https://g.page/r/CSNoRO8NxEUQEBM/review",
        permanent: false,
      },
      // Règles précises AVANT le générique /fr/:path* : sinon les anciennes
      // pages /fr/*.aspx (backlinks) étaient réécrites en /*.aspx -> 404.
      ...expandRedirects(redirectRules),
      // FR est servi sans préfixe (localePrefix "as-needed") : next-intl redirige
      // /fr/... en 307 (temporaire), et Google garde ces URL indexées. On force
      // une 308 permanente ici, avant le middleware.
      { source: "/fr", destination: "/", permanent: true },
      { source: "/fr/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

const createNextIntlPlugin = require("next-intl/plugin");
const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

module.exports = withNextIntl(nextConfig);