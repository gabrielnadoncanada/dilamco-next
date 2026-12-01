import { defineBlock } from "@/features/page-builder/model/defineBlock";
import { HeroLeadFormSchema } from "./schema";
import { HeroLeadForm } from "./ui";

export const heroLeadForm = defineBlock({
  type: "hero",
  variant: "lead-form",
  schema: HeroLeadFormSchema,
  Component: HeroLeadForm,
  defaultFrame: {
    container: "xl",
    paddingY: "md",
    surface: "default",
    headerAlign: "left",
    contentAlign: "left",
  },
});
