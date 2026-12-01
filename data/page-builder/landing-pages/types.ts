import type { QuickFormService } from "@/lib/quick-form-services";

/**
 * Variante du hero d'une page d'atterrissage selon le type de travaux cherché
 * (`?travaux=<valeur>` dans l'URL finale du groupe d'annonces) : le titre
 * reprend la recherche de l'internaute (correspondance annonce → page).
 */
export type LandingServiceVariant = {
  heading: string;
  description: string;
  /** Fourchette déjà publiée sur la page du service ; remplace le 2e fait du hero. */
  pricePoint?: string;
  /** Photo réelle seulement ; sans photo propre au service, on garde celle par défaut. */
  image?: { src: string; alt: string };
};

export type LandingServiceVariants = Partial<
  Record<QuickFormService, LandingServiceVariant>
>;
