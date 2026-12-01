import { ArrowUpRight } from "lucide-react";
import { useLocale } from "next-intl";

import { Heading } from "@/components/elements/heading";
import { Stars } from "@/components/ReviewProof";
import { SITE } from "@/seo/schema/site";
import type { GridGoogleReviewsProps } from "./schema";

const COPY = {
  fr: {
    count: (n: number) => `${n} avis Google`,
    link: "Lire tous les avis sur Google",
    open: "« ",
    close: " »",
  },
  en: {
    count: (n: number) => `${n} Google reviews`,
    link: "Read every review on Google",
    open: "“",
    close: "”",
  },
} as const;

/**
 * Preuve sociale : note Google, nombre d'avis et avis avec texte de la fiche.
 * Titre et note à gauche, citations à droite ; lien vers la fiche pour vérifier.
 */
export function GridGoogleReviews(props: GridGoogleReviewsProps) {
  const locale = useLocale() === "en" ? "en" : "fr";
  const t = COPY[locale];
  const { ratingValue, reviewCount, items } = SITE.reviews;
  const rating = ratingValue.toLocaleString(locale === "en" ? "en-CA" : "fr-CA", {
    minimumFractionDigits: 1,
  });

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-4">
        <Heading as="h2" variant="h2">
          {props.heading}
        </Heading>
        <div className="mt-6 flex items-center gap-4">
          <p className="text-numeral text-[length:var(--title-2)] text-foreground">{rating}</p>
          <div>
            <Stars rating={ratingValue} />
            <p className="mt-1 text-sm text-muted-foreground">{t.count(reviewCount)}</p>
          </div>
        </div>
        <a
          href={SITE.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-5 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-primary transition-ui focus-ring hover:text-primary-deep"
        >
          {t.link}
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-ui group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
        {items.map((review) => (
          <li key={review.author}>
            <figure className="flex h-full flex-col rounded-card bg-card p-6">
              <Stars rating={review.rating} />
              <blockquote className="mt-4 font-display text-[length:var(--title-5)] font-medium leading-snug tracking-[-0.01em] text-foreground">
                {t.open}
                {review.body}
                {t.close}
              </blockquote>
              <figcaption className="mt-auto pt-5 text-sm font-semibold text-muted-foreground">
                {review.author}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
