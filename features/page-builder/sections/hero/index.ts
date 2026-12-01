import { heroImageOverlay } from "./variants/image-overlay";
import { heroCentered } from "./variants/centered";
import { heroSplitImage } from "./variants/split-image";
import { heroFeatureListImage } from "./variants/feature-list-image";
import { heroZone } from "./variants/zone";
import { heroCenteredMeta } from "./variants/centered-meta";
import { heroLeadForm } from "./variants/lead-form";

export const heroDefs = [
  heroImageOverlay,
  heroCentered,
  heroSplitImage,
  heroFeatureListImage,
  heroZone,
  heroCenteredMeta,
  heroLeadForm,
] as const;
