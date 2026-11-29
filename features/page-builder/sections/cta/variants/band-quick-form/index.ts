import { defineBlock } from "@/features/page-builder/model/defineBlock";
import { CtaBandQuickFormSchema } from "./schema";
import { CtaBandQuickForm } from "./ui";

export const ctaBandQuickForm = defineBlock({
  type: "cta",
  variant: "band-quick-form",
  schema: CtaBandQuickFormSchema,
  Component: CtaBandQuickForm,
  defaultFrame: {
    container: "xl",
    paddingY: "md",
    surface: "default",
    headerAlign: "left",
    contentAlign: "left",
  },
});
