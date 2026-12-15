import { z } from "zod";
export const Schema = z.object({
  heading: z.string().min(1),
  view: z.enum(["comparison", "checklist"]),
  city: z.enum(["Kirkland", "Beaconsfield"]).optional(),
});
export type Props = z.infer<typeof Schema>;
