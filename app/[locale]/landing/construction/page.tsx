import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { renderTemplatePage } from "@/features/page-builder/page/template-registry";
import { getLandingPage, isQuickFormService } from "@/data/page-builder/landing-pages";
import { createPageMetadata } from "@/lib/metadata";
import { routing, type AppLocale } from "@/i18n/routing";

// noindex hérité de app/[locale]/landing/layout.tsx (createPageMetadata ne
// définit pas `robots`, la valeur du segment parent s'applique).
// `?travaux=<type>` (URL finale d'un groupe d'annonces) adapte le hero au
// type de travaux cherché : rendu à la demande, pas de page statique.

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function resolveLocale(value: string): AppLocale {
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return createPageMetadata(getLandingPage("construction", locale).metadata, locale);
}

export default async function ConstructionLandingPage({ params, searchParams }: Props) {
  const locale = resolveLocale((await params).locale);
  setRequestLocale(locale);
  const travaux = (await searchParams).travaux;
  const service = isQuickFormService(travaux) ? travaux : undefined;
  return renderTemplatePage(getLandingPage("construction", locale, service));
}
