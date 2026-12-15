import { defineBlock } from "@/features/page-builder/model/defineBlock";
import { Schema } from "./schema";
import { Panel } from "./ui";

export const interactiveSplit = defineBlock({
  type: "cta",
  variant: "interactive-split",
  schema: Schema,
  Component: Panel,
  defaultFrame: {
    container: "xl",
    paddingY: "md",
    surface: "default",
    headerAlign: "left",
    contentAlign: "left",
  },
});
