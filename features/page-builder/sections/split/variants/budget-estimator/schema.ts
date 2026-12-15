import { z } from "zod";
import { ActionsSchema } from "../../../shared/schema/action";

const FormulaSchema = z.object({
  label: z.string().min(1).max(48),
  /** « from » = à partir de min ; « range » = min à max ; « about » = près de min ; « over » = plus de min. */
  kind: z.enum(["from", "range", "about", "over"]),
  min: z.number().positive(),
  max: z.number().positive().optional(),
  includes: z.string().min(1).max(160),
});

export const SplitBudgetEstimatorSchema = z.object({
  heading: z.string().min(1).max(80),
  intro: z.string().min(1).max(200).optional(),
  labels: z.object({
    formula: z.string().min(1).max(60),
    decisions: z.string().min(1).max(80),
    beforeTax: z.string().min(1).max(40),
    withTax: z.string().min(1).max(60),
    position: z.string().min(1).max(60),
    from: z.string().min(1).max(20),
    about: z.string().min(1).max(20),
    over: z.string().min(1).max(20),
    to: z.string().min(1).max(10),
  }),
  formulas: z.array(FormulaSchema).min(2).max(4),
  defaultFormula: z.number().int().min(0),
  /** Décisions qui font monter (up) ou baisser (down) la facture, reprises de la page. */
  decisions: z
    .array(z.object({ label: z.string().min(1).max(80), effect: z.enum(["up", "down"]) }))
    .min(2)
    .max(7),
  /** Où se situe le projet dans la fourchette, selon les décisions cochées. */
  positions: z.object({
    low: z.string().min(1).max(200),
    high: z.string().min(1).max(200),
  }),
  /** TPS + TVQ (0,14975 au Québec). */
  taxRate: z.number().min(0).max(0.5),
  disclaimer: z.string().min(1).max(240),
  actions: ActionsSchema.optional(),
});

export type SplitBudgetEstimatorProps = z.infer<typeof SplitBudgetEstimatorSchema>;
