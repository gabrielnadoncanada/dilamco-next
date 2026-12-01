import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { renderTemplatePage } from "@/features/page-builder/page/template-registry";
import { getLandingPage } from "@/data/page-builder/landing-pages";
import { createPageMetadata } from "@/lib/metadata";
import { routing, type AppLocale } from "@/i18n/routing";

// noindex hérité de app/[locale]/landing/layout.tsx (createPageMetadata ne
// définit pas `robots`, la valeur du segment parent s'applique).

function resolveLocale(value: string): AppLocale {
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return createPageMetadata(getLandingPage("construction", locale).metadata, locale);
}

export default async function ConstructionLandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  setRequestLocale(locale);
  return renderTemplatePage(getLandingPage("construction", locale));
}
