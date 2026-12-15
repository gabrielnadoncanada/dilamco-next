import { interactiveSplit } from "./variants/interactive-split";
import { ctaBandSplitActions } from "./variants/band-split-actions";
import { ctaBandQuickForm } from "./variants/band-quick-form";
import { ctaCenteredLinksAction } from "./variants/centered-links-action";

export const ctaDefs = [
  interactiveSplit,
  ctaBandSplitActions,
  ctaBandQuickForm,
  ctaCenteredLinksAction,
] as const;
