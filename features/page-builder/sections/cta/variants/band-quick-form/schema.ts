import { z } from "zod";

/** Types de travaux proposés dans le formulaire court (sous-ensemble de lib/contact-actions). */
export const QUICK_FORM_SERVICES = [
  "cuisine",
  "salle-de-bain",
  "sous-sol",
  "agrandissement",
  "plancher",
  "portes-et-fenetres",
  "toiture",
  "apres-sinistre",
  "renovation-complete",
  "autre",
] as const;

export const CtaBandQuickFormSchema = z.object({
  heading: z.string().min(1),
  /** Facultative : un fait que le formulaire ne dit pas (délai, visite gratuite). */
  intro: z.string().min(1).optional(),
  /** Type de travaux présélectionné (page de service). */
  service: z.enum(QUICK_FORM_SERVICES).optional(),
  /** Ville présélectionnée (page zone). */
  city: z.string().min(1).optional(),
  submitLabel: z.string().min(1),
});

export type CtaBandQuickFormProps = z.infer<typeof CtaBandQuickFormSchema>;
