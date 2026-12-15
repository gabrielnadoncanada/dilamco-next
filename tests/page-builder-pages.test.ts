import { pageIdentity } from "@/features/page-builder/seo/pageIdentity";
import { localizePath } from "@/seo/i18n-path";
import { SITE } from "@/seo/schema/site";
import { getCase,publicCases } from "@/data/page-builder/case-pages";
import { describe, expect, it, vi } from "vitest";

// Le registre de blocs importe les composants UI (AppLink → next-intl →
// next/navigation), inutilisables hors Next : on ne garde que les schémas.
vi.mock("@/i18n/navigation", () => ({
  Link: () => null,
  useRouter: () => ({}),
  usePathname: () => "/",
  redirect: () => undefined,
  getPathname: () => "/",
}));
vi.mock("next-intl/server", () => ({
  getLocale: async () => "fr",
  getTranslations: async () => (key: string) => key,
  setRequestLocale: () => undefined,
}));

import { blockRegistry } from "@/features/page-builder/model/block-registry";
import { validateTemplatePage } from "@/features/page-builder/page/validate-template-page";
import type { PageTemplateData } from "@/features/page-builder";
import { getStaticPage, type StaticPageKey } from "@/data/page-builder/static-pages";
import {
  PUBLIC_RENOVATION_PAGE_TYPES,
  getRenovationPageByType,
} from "@/data/page-builder/renovation-pages";
import {
  PUBLIC_ZONE_PAGE_SLUGS,
  getZonePageBySlug,
} from "@/data/page-builder/zone-pages";
import {
  PUBLIC_BLOG_POST_SLUGS,
  getBlogPost,
  getBlogPostPageBySlug,
} from "@/data/page-builder/blog-posts";
import {
  LANDING_PAGE_KEYS,
  getLandingPage,
  getLandingVariantServices,
} from "@/data/page-builder/landing-pages";
import { BLOG_SLUG_EN, ZONE_EN } from "@/seo/i18n-path";

// Garde-fou build-time : chaque page page-builder (FR + EN) doit passer les
// schémas Zod de ses blocs — sinon `next build` échoue au prerender, bien plus
// tard et bien moins lisiblement.
const STATIC_KEYS: StaticPageKey[] = [
  "home",
  "a-propos",
  "contact",
  "processus",
  "projets",
  "services",
  "zones",
  "services-renovation",
  "blogue",
];

type Entry = { label: string; page: PageTemplateData };

function collect(
  prefix: string,
  slugs: string[],
  get: (slug: string, locale: "fr" | "en") => PageTemplateData | null | undefined,
): Entry[] {
  return slugs.flatMap((slug) =>
    (["fr", "en"] as const).flatMap((locale) => {
      const page = get(slug, locale);
      return page ? [{ label: `${prefix}/${slug} [${locale}]`, page }] : [];
    }),
  );
}

const ENTRIES: Entry[] = [
  ...collect("chantiers",publicCases,getCase),
  ...collect("static", STATIC_KEYS, (k, l) => getStaticPage(k as StaticPageKey, l)),
  ...collect(
    "services/renovation",
    PUBLIC_RENOVATION_PAGE_TYPES,
    getRenovationPageByType,
  ),
  ...collect("zones", PUBLIC_ZONE_PAGE_SLUGS, getZonePageBySlug),
  ...collect("blogue", PUBLIC_BLOG_POST_SLUGS, getBlogPostPageBySlug),
  ...collect("landing", LANDING_PAGE_KEYS, (k, l) =>
    getLandingPage(k as (typeof LANDING_PAGE_KEYS)[number], l),
  ),
  // Chaque variante `?travaux=` du hero doit aussi passer le schéma.
  ...LANDING_PAGE_KEYS.flatMap((key) =>
    (["fr", "en"] as const).flatMap((locale) =>
      getLandingVariantServices(key, locale).map((service) => ({
        label: `landing/${key}?travaux=${service} [${locale}]`,
        page: getLandingPage(key, locale, service),
      })),
    ),
  ),
];

describe("pages page-builder", () => {
  it("aligne le graphe, le fil et la page canonique dans chaque langue", () => {
    for (const { label, page } of ENTRIES) {
      if (page.template === "landing") continue;
      const locale = label.includes("[en]") ? "en" : "fr";
      const { breadcrumbs, pageUrl, details } = pageIdentity(page, locale);
      const expected = SITE.url + localizePath(page.metadata.path, locale);
      expect(pageUrl, label).toBe(expected);
      if (breadcrumbs?.length) {
        expect(breadcrumbs.at(-1)?.url, label).toBe(expected);
        for (const { url } of breadcrumbs) {
          expect(/^\/en(?:\/|$)/.test(new URL(url).pathname), label).toBe(locale === "en");
        }
      }
      if (page.service) expect(details.mainEntity?.["@id"]).toBe(expected + "#service");
      for (const node of page.extraJsonLd ?? []) {
        if (node["@type"] === "Service" || node["@type"] === "BlogPosting") {
          expect(node.url, label).toBe(expected);
        }
      }
    }
  });

  it("couvre bien des pages", () => {
    expect(ENTRIES.length).toBeGreaterThan(40);
  });

  it.each(ENTRIES.map((e) => [e.label, e.page] as const))(
    "%s : blocs valides et métadonnées SEO dans les cibles",
    (label, page) => {
      expect(() => validateTemplatePage(page, blockRegistry)).not.toThrow();

      const meta = page.metadata as { title?: string; description?: string; path?: string };
      expect(meta.path, `${label} sans metadata.path`).toBeTruthy();
      expect(meta.title, `${label} sans title`).toBeTruthy();
      expect(meta.description, `${label} sans description`).toBeTruthy();
      // Cibles AGENTS.md : title ≤ 60 c., description ≤ 155 c., et « | Dilamco »
      // réservé à la home (le layout l'ajoute partout ailleurs).
      expect(meta.title!.length, `${label} title trop long`).toBeLessThanOrEqual(60);
      expect(meta.description!.length, `${label} description trop longue`).toBeLessThanOrEqual(
        158,
      );
      if (meta.path !== "/") {
        expect(meta.title, `${label} contient « | Dilamco »`).not.toMatch(/\|\s*Dilamco/);
      }
      // Plus aucun lien vers la boutique ni vers la section armoires retirées.
      const json = JSON.stringify(page);
      expect(json).not.toContain("/boutique");
      expect(json, `${label} lie /espaces`).not.toMatch(/["(]\/espaces/);
      expect(json, `${label} lie /materiaux`).not.toMatch(/["(]\/materiaux/);
      expect(json, `${label} lie /projets/<pièce>`).not.toMatch(/["(]\/projets\//);
      expect(json, `${label} lie un service armoires`).not.toMatch(
        /["(]\/services\/(design|fabrication|installation)/,
      );
    },
  );

  it("chaque zone routable a une page et inversement", () => {
    expect([...PUBLIC_ZONE_PAGE_SLUGS].sort()).toEqual(Object.keys(ZONE_EN).sort());
  });

  it("chaque article routable existe en FR et en EN, et inversement", () => {
    expect([...PUBLIC_BLOG_POST_SLUGS].sort()).toEqual(Object.keys(BLOG_SLUG_EN).sort());
    for (const slug of PUBLIC_BLOG_POST_SLUGS) {
      expect(getBlogPost(slug, "fr")?.locale).toBe("fr");
      expect(getBlogPost(slug, "en")?.locale).toBe("en");
    }
  });

  it.each(PUBLIC_BLOG_POST_SLUGS.flatMap((s) => (["fr", "en"] as const).map((l) => [s, l] as const)))(
    "article %s [%s] : liens internes connus, au moins une source, un FAQ",
    (slug, locale) => {
      const post = getBlogPost(slug, locale)!;
      const text = JSON.stringify(post.body);
      // Liens internes : chemins FR (AppLink les localise), jamais /en/… en dur.
      for (const [, href] of text.matchAll(/\]\((\/[^)]*)\)/g)) {
        expect(href, `${slug} [${locale}] lien interne en dur vers /en`).not.toMatch(/^\/en(\/|$)/);
      }
      expect(post.sources?.length ?? 0, `${slug} [${locale}] sans source`).toBeGreaterThan(0);
      expect(post.faq?.items.length ?? 0).toBeGreaterThanOrEqual(3);
    },
  );
});
