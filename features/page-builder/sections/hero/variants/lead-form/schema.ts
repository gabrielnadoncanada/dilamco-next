import { z } from "zod";
import { ImageSchema } from "@/features/page-builder/sections/shared/schema";
import { QUICK_FORM_SERVICES } from "@/lib/quick-form-services";

export const HeroLeadFormSchema = z.object({
  /** 1 à 4 mots : le secteur desservi. */
  eyebrow: z.string().min(1).optional(),
  heading: z.string().min(1),
  description: z.string().min(1),
  /** 2 à 3 faits vérifiables, une ligne chacun. */
  points: z.array(z.string().min(1)).min(2).max(3),
  /** Libellé du bouton d'appel ; le numéro vient de SITE.telephone. */
  callLabel: z.string().min(1),
  image: ImageSchema,
  form: z.object({
    heading: z.string().min(1),
    /** Ce qui se passe après l'envoi (délai de rappel, visite). */
    intro: z.string().min(1).optional(),
    submitLabel: z.string().min(1),
    /** Type de travaux présélectionné (posé par `?travaux=`, voir data/page-builder/landing-pages). */
    service: z.enum(QUICK_FORM_SERVICES).optional(),
    /** Phrase de réassurance sous le bouton (engagement, usage des coordonnées). */
    note: z.string().min(1).optional(),
  }),
});

export type HeroLeadFormProps = z.infer<typeof HeroLeadFormSchema>;
