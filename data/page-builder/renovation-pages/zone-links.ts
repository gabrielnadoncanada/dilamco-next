import type { Block } from "@/features/page-builder/model/block-types";

// Bloc « dans votre ville » des pages de rénovation : relie chaque service aux
// pages zones (maillage interne vers le SEO local). Noms seuls, sans
// description, pour ne pas répéter la même prose sur huit pages.
const ZONES: Array<[slug: string, fr: string, en: string]> = [
  ["pierrefonds-roxboro", "Pierrefonds-Roxboro", "Pierrefonds-Roxboro"],
  ["dollard-des-ormeaux", "Dollard-des-Ormeaux", "Dollard-des-Ormeaux"],
  ["kirkland", "Kirkland", "Kirkland"],
  ["pointe-claire", "Pointe-Claire", "Pointe-Claire"],
  ["beaconsfield", "Beaconsfield", "Beaconsfield"],
  ["dorval", "Dorval", "Dorval"],
  ["ile-bizard-sainte-genevieve", "L'Île-Bizard–Sainte-Geneviève", "L'Île-Bizard–Sainte-Geneviève"],
  ["saint-laurent", "Saint-Laurent", "Saint-Laurent"],
  ["laval", "Laval", "Laval"],
  ["vaudreuil-dorion", "Vaudreuil-Dorion", "Vaudreuil-Dorion"],
  ["saint-lazare", "Saint-Lazare", "Saint-Lazare"],
  ["rive-sud", "Rive-Sud", "South Shore"],
  ["montreal", "Montréal", "Montréal"],
  ["ahuntsic-cartierville", "Ahuntsic-Cartierville", "Ahuntsic-Cartierville"],
];

export function zoneLinksBlock(locale: "fr" | "en", heading: string): Block {
  return {
    id: "zones",
    content: {
      type: "grid",
      variant: "link-cards-compact",
      props: {
        heading,
        columns: "3",
        items: ZONES.map(([slug, fr, en]) => ({
          title: locale === "en" ? en : fr,
          href: `/zones/${slug}`,
        })),
      },
    },
  };
}
