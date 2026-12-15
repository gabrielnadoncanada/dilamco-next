import { z } from "zod";
import { QUICK_FORM_SERVICES } from "@/lib/quick-form-services";

export { QUICK_FORM_SERVICES };

export const CtaBandQuickFormSchema = z.object({
  heading: z.string().min(1),
  /** Facultative : un fait que le formulaire ne dit pas (délai, visite gratuite). */
  intro: z.string().min(1).optional(),
  /** Type de travaux présélectionné (page de service). */
  service: z.enum(QUICK_FORM_SERVICES).optional(),
  /** Ville présélectionnée (page zone). */
  reference: z.string().max(150).optional(),
  city: z.string().min(1).optional(),
  submitLabel: z.string().min(1),
});

export type CtaBandQuickFormProps = z.infer<typeof CtaBandQuickFormSchema>;
