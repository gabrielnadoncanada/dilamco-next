import type { PageTemplateData } from "@/features/page-builder";
import type { AppLocale } from "@/i18n/routing";
import { QUICK_FORM_SERVICES, type QuickFormService } from "@/lib/quick-form-services";
import type { HeroLeadFormProps } from "@/features/page-builder/sections/hero/variants/lead-form/schema";

import { page as construction, serviceVariants } from "./construction";
import { pageEn as constructionEn, serviceVariantsEn } from "./construction.en";
import type { LandingServiceVariants } from "./types";

// Pages d'atterrissage (trafic payant) : gabarit `landing`, toujours noindex
// et hors sitemap. Une entrée par chemin sous /landing.
const fr = {
  construction,
} satisfies Record<string, PageTemplateData>;

const en: Record<keyof typeof fr, PageTemplateData> = {
  construction: constructionEn,
};

const variants: Record<keyof typeof fr, Record<AppLocale, LandingServiceVariants>> = {
  construction: { fr: serviceVariants, en: serviceVariantsEn },
};

export type LandingPageKey = keyof typeof fr;

export const LANDING_PAGE_KEYS = Object.keys(fr) as LandingPageKey[];

export function isQuickFormService(value: unknown): value is QuickFormService {
  return typeof value === "string" && (QUICK_FORM_SERVICES as readonly string[]).includes(value);
}

/**
 * Page d'atterrissage, éventuellement adaptée au type de travaux cherché
 * (`?travaux=`) : titre, description, fourchette de prix et photo du hero,
 * type de travaux présélectionné dans le formulaire.
 */
export function getLandingPage(
  key: LandingPageKey,
  locale: AppLocale = "fr",
  service?: QuickFormService,
): PageTemplateData {
  const page = locale === "en" ? en[key] : fr[key];
  const variant = service ? variants[key][locale][service] : undefined;
  if (!service) return page;

  return {
    ...page,
    blocks: page.blocks.map((block) => {
      if (block.content.type !== "hero" || block.content.variant !== "lead-form") {
        return block;
      }
      const props = block.content.props as HeroLeadFormProps;
      const points = [...props.points];
      if (variant?.pricePoint) points[1] = variant.pricePoint;
      return {
        ...block,
        content: {
          ...block.content,
          props: {
            ...props,
            heading: variant?.heading ?? props.heading,
            description: variant?.description ?? props.description,
            image: variant?.image ?? props.image,
            points,
            form: { ...props.form, service },
          } satisfies HeroLeadFormProps,
        },
      };
    }),
  };
}

/** Variantes déclarées, pour les tests (chaque variante doit passer le schéma du hero). */
export function getLandingVariantServices(key: LandingPageKey, locale: AppLocale) {
  return Object.keys(variants[key][locale]).filter(isQuickFormService);
}
