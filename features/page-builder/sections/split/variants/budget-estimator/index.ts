import { defineBlock } from "@/features/page-builder/model/defineBlock";
import { SplitBudgetEstimatorSchema } from "./schema";
import { SplitBudgetEstimator } from "./ui";

export const splitBudgetEstimator = defineBlock({
  type: "split",
  variant: "budget-estimator",
  schema: SplitBudgetEstimatorSchema,
  Component: SplitBudgetEstimator,
  defaultFrame: {
    container: "xl",
    paddingY: "lg",
    headerAlign: "left",
    contentAlign: "left",
  },
});
