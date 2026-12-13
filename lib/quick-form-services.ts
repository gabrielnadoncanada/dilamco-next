/**
 * Types de travaux proposés dans le formulaire court (sous-ensemble des valeurs
 * `espace` acceptées par lib/contact-actions). Module sans "use client" : les
 * schémas Zod côté serveur l'importent aussi.
 */
export const QUICK_FORM_SERVICES = [
  "cuisine",
  "salle-de-bain",
  "sous-sol",
  "agrandissement",
  "plancher",
  "portes-et-fenetres",
  "toiture",
  "apres-sinistre",
  "drain-fondation",
  "renovation-complete",
  "commercial",
  "autre",
] as const;

export type QuickFormService = (typeof QUICK_FORM_SERVICES)[number];
