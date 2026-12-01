import { defineBlock } from "@/features/page-builder/model/defineBlock";
import { GridGoogleReviewsSchema } from "./schema";
import { GridGoogleReviews } from "./ui";

export const gridGoogleReviews = defineBlock({
  type: "grid",
  variant: "google-reviews",
  schema: GridGoogleReviewsSchema,
  Component: GridGoogleReviews,
  defaultFrame: {
    container: "xl",
    paddingY: "md",
    surface: "default",
    headerAlign: "left",
    contentAlign: "left",
  },
});
