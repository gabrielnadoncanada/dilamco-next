import { getLocale } from "next-intl/server";

import { JsonLd } from "@/seo/JsonLd";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  imageObjectJsonLd,
  serviceJsonLd,
  webPageJsonLd,
} from "@/seo/schema/builders";
import { pageIdentity } from "../seo/pageIdentity";
import type { AppLocale } from "@/i18n/routing";
import type { BuilderTemplatePage } from "../page/definitions";
import { extractFaqItems, extractImages } from "../seo/extractStructuredData";
import type { Registry } from "../model/block-types";
import { PageRenderer } from "../ui/PageRenderer";
import Header from "@/components/Header";
import { PageBreadcrumbs } from "@/components/PageBreadcrumbs";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { Footer } from "@/components/Footer";

export async function BuilderPageTemplate(props: {
  data: BuilderTemplatePage;
  blockRegistry: Registry;
}) {
  const { data, blockRegistry } = props;
  const locale = (await getLocale()) as AppLocale;
  const faqItems = extractFaqItems(data.blocks, blockRegistry);
  const { pageUrl, updatedAt, breadcrumbs, details } = pageIdentity(data, locale);
  // Max 12 ImageObject pour éviter d'alourdir le JSON-LD.
  const images = extractImages(data.blocks).slice(0, 12);

  return (
    <>
      {breadcrumbs && breadcrumbs.length > 0 ? (
        <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      ) : null}
      {data.service ? (
        <JsonLd data={serviceJsonLd({ ...data.service, url: pageUrl ?? data.service.url })} />
      ) : null}
      {pageUrl ? (
        <JsonLd
          data={webPageJsonLd({ ...details, url: pageUrl, dateModified: updatedAt, locale })}
        />
      ) : null}
      {faqItems.length > 0 ? <JsonLd data={faqJsonLd(faqItems)} /> : null}
      {images.map((img, index) => (
        <JsonLd
          key={`img-${index}`}
          data={imageObjectJsonLd({
            src: img.src,
            caption: img.alt || undefined,
            pageUrl,
            representativeOfPage: index === 0,
          })}
        />
      ))}
      {data.extraJsonLd?.map((jsonLd, index) => (
        <JsonLd key={index} data={jsonLd} />
      ))}
      <Header />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <PageBreadcrumbs items={data.breadcrumbs} />
        <PageRenderer blocks={data.blocks} blockRegistry={blockRegistry} />
      </main>
      <Footer />
      <MobileStickyCta hidden={pageUrl?.endsWith("/contact") ?? false} />
    </>
  );
}
