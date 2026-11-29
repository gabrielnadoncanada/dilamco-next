import { useLocale } from "next-intl";

import { cn } from "@/lib/utils";
import { SITE } from "@/seo/schema/site";

export function Stars({ rating, className }: { rating: number; className?: string }) {
  // Étoiles monochromes (couleur du texte courant) — jamais de doré.
  return (
    <span
      className={cn("inline-flex items-center gap-0.5 text-primary", className)}
      aria-hidden="true"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill={i < Math.round(rating) ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.77l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85z" />
        </svg>
      ))}
    </span>
  );
}

/**
 * Preuve sociale sous les boutons d'un hero : note et nombre d'avis de la
 * fiche Google (source unique : SITE.reviews), lien vers les avis.
 */
export function ReviewProof({
  tone = "default",
  className,
}: {
  tone?: "default" | "inverse";
  className?: string;
}) {
  const locale = useLocale() === "en" ? "en" : "fr";
  const { ratingValue, reviewCount } = SITE.reviews;
  const rating = ratingValue.toLocaleString(locale === "en" ? "en-CA" : "fr-CA", {
    minimumFractionDigits: 1,
  });
  const isInverse = tone === "inverse";

  return (
    <a
      href={SITE.googleReviewsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 rounded-sm text-sm font-medium underline-offset-4 transition-ui hover:underline",
        isInverse ? "text-white/85 focus-ring-inverse" : "text-muted-foreground focus-ring",
        className,
      )}
    >
      <Stars rating={ratingValue} className={isInverse ? "text-white" : undefined} />
      <span>
        <span className={cn("font-semibold", isInverse ? "text-white" : "text-foreground")}>
          {rating}
        </span>
        {" · "}
        {locale === "en" ? `${reviewCount} Google reviews` : `${reviewCount} avis Google`}
      </span>
    </a>
  );
}
