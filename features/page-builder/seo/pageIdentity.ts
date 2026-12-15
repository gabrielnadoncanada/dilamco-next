import { localizePath } from "@/seo/i18n-path";
import { SITE } from "@/seo/schema/site";
import { getContentDate } from "@/lib/seo/content-dates";
import type { BuilderTemplatePage } from "../page/definitions";

// Le chemin interne identifie la date Git. Seule l'URL publique apparait dans le graphe.
export function pageIdentity(page: BuilderTemplatePage, locale: "fr" | "en") {
  const meta = page.metadata;
  const source = typeof meta === "object" && "path" in meta ? meta : undefined;
  const publicUrl = (url: string) => {
    const parsed = new URL(url, SITE.url);
    if (parsed.origin !== SITE.url || /^\/en(?:\/|$)/.test(parsed.pathname)) return url;
    return SITE.url + localizePath(parsed.pathname, locale);
  };
  const breadcrumbs = page.breadcrumbs?.map(({ name, url }) => ({ name, url: publicUrl(url) }));
  const pageUrl = source
    ? SITE.url + (source.localizedPaths?.[locale] ?? localizePath(source.path, locale))
    : breadcrumbs?.at(-1)?.url;
  const article = page.extraJsonLd?.find((item) => item["@type"] === "BlogPosting");
  const updatedAt = typeof article?.dateModified === "string"
    ? article.dateModified
    : source ? getContentDate(source.path) : undefined;
  const mainEntity = page.service ? "#service" : article ? "#article" : undefined;
  return {
    breadcrumbs, pageUrl, updatedAt,
    details: {
      name: source?.title,
      description: source?.description,
      mainEntity: pageUrl && mainEntity ? { "@id": pageUrl + mainEntity } : undefined,
    },
  };
}
