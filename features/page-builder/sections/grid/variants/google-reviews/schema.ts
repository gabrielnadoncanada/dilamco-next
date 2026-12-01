import { z } from "zod";

/**
 * Avis Google réels (source unique : SITE.reviews, recopiés de la fiche). Le
 * bloc ne prend que son titre : on ne saisit jamais un avis dans les données
 * d'une page, pour ne pas fabriquer de témoignage.
 */
export const GridGoogleReviewsSchema = z.object({
  heading: z.string().min(1),
});

export type GridGoogleReviewsProps = z.infer<typeof GridGoogleReviewsSchema>;
