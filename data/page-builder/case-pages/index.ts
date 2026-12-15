import type { PageTemplateData } from "@/features/page-builder";
import { localizePath } from "@/seo/i18n-path";
import { SITE } from "@/seo/schema/site";
import type { QuickFormService } from "@/lib/quick-form-services";
import slugs from "@/seo/site-slugs.json";

type Copy = [string, string];
type Details = {
  name: Copy;
  image: string;
  landscape?: boolean;
  city: "rive-sud" | "vaudreuil-dorion";
  service: QuickFormService;
  intro: Copy;
  check: Copy;
  costs: Copy;
  related: keyof typeof slugs;
};
// Photos et secteurs confirmes dans la galerie des realisations. Les conseils
// concernent le prochain projet et ne decrivent pas des travaux non documentes.
const cases: Record<keyof typeof slugs, Details> = {
  "douche-vitree-rive-sud": {
    name: [
      "Salle de bain avec douche vitrée sur la Rive-Sud",
      "South Shore bathroom with a glass shower",
    ],
    image: "salle-de-bain-douche-italienne-verre-01",
    city: "rive-sud",
    service: "salle-de-bain",
    intro: [
      "Dans cette salle de bain de la Rive-Sud, la paroi vitrée laisse voir la céramique de la douche à l’italienne. Vous souhaitez un résultat semblable ? Commencez par situer le drain et la porte sur un croquis.",
      "This South Shore bathroom features a walk-in shower with a glass partition that keeps the tile in view. For a similar layout, mark the door and drain on a sketch first.",
    ],
    check: [
      "Une photo de la douche actuelle et une vue depuis la porte nous aident à voir les dégagements. Ajoutez la largeur de l’ouverture et précisez si vous souhaitez enlever le seuil.",
      "Send a photo of the current shower and a view from the doorway. Include the opening width and whether you want a curbless entry.",
    ],
    costs: [
      "Conserver le drain ou le déplacer change la portée des travaux. Faites détailler la préparation du sol, l’étanchéité, le verre et la pose de la céramique.",
      "Keeping or moving the drain changes the scope. Ask for floor preparation, waterproofing, glass and tile installation as separate items.",
    ],
    related: "cuisine-ilot-quartz-rive-sud",
  },
  "escalier-verre-vaudreuil-dorion": {
    name: [
      "Escalier avec rampe en verre à Vaudreuil-Dorion",
      "Glass stair railing in Vaudreuil-Dorion",
    ],
    image: "escalier-rampe-verre-finition-interieure-01",
    city: "vaudreuil-dorion",
    service: "autre",
    intro: [
      "À Vaudreuil-Dorion, la rampe vitrée de cet escalier garde la vue ouverte entre les niveaux. Pour préparer un projet semblable, il faut distinguer la rampe des marches et des paliers.",
      "The glass railing on this Vaudreuil-Dorion staircase keeps the view open between levels. A comparable quote separates the railing, steps and landings.",
    ],
    check: [
      "Photographiez l’escalier au complet depuis le bas et le haut. Indiquez le nombre de marches, les changements de direction et les parties à conserver.",
      "Show the full staircase from the top and bottom. Include the step count, changes of direction and parts you want to keep.",
    ],
    costs: [
      "Remplacer une rampe seule et refaire les marches sont deux mandats différents. Précisez si la finition doit se prolonger sur le palier et le plancher voisin.",
      "Replacing just the railing differs from refinishing all the treads. Specify whether the landing and adjoining flooring need to match.",
    ],
    related: "bois-franc-vaudreuil-dorion",
  },
  "bois-franc-vaudreuil-dorion": {
    name: ["Plancher de bois franc à Vaudreuil-Dorion", "Hardwood flooring in Vaudreuil-Dorion"],
    image: "plancher-bois-franc-neuf-01",
    city: "vaudreuil-dorion",
    service: "plancher",
    intro: [
      "Ce plancher de bois franc a été posé à Vaudreuil-Dorion. Pour comparer les options chez vous, identifiez les pièces à couvrir et les endroits où le nouveau bois rejoint un autre revêtement.",
      "Dilamco installed this hardwood floor in Vaudreuil-Dorion. To compare options, list the rooms you want to cover and where the wood meets another flooring material.",
    ],
    check: [
      "Notez la longueur et la largeur de chaque pièce. Une photo des seuils montre les raccords à prévoir avec les pièces voisines.",
      "Note each room’s length and width. Photos of thresholds help identify transitions to adjacent rooms.",
    ],
    costs: [
      "Une soumission au pied carré peut laisser de côté le retrait du plancher actuel, le nivellement, les plinthes et les transitions. Faites préciser ces postes.",
      "A price per square foot can leave out removal, levelling, baseboards and transitions. Ask for these items separately.",
    ],
    related: "escalier-verre-vaudreuil-dorion",
  },
  "cuisine-ilot-quartz-rive-sud": {
    name: [
      "Cuisine blanche avec îlot en quartz sur la Rive-Sud",
      "White kitchen with a quartz island on the South Shore",
    ],
    image: "cuisine-blanche-ilot-quartz-01",
    landscape: true,
    city: "rive-sud",
    service: "cuisine",
    intro: [
      "Cette cuisine de la Rive-Sud associe des armoires blanches à un îlot en quartz. Pour adapter cet aménagement à votre pièce, commencez par les passages autour de l’îlot.",
      "This South Shore kitchen combines white cabinetry with a quartz island. To adapt the layout to your home, start with how people move around the island.",
    ],
    check: [
      "Sur un croquis, placez les fenêtres, les portes, l’évier et les électroménagers. Ajoutez les dimensions de la pièce et le nombre de places souhaitées à l’îlot.",
      "Mark doors, windows, sink and appliances on a sketch. Add room dimensions and how many seats you would like at the island.",
    ],
    costs: [
      "La surface du quartz, les découpes et le déplacement des raccordements changent le budget. Comparez aussi le plancher prévu sous les armoires et dans les pièces attenantes.",
      "Quartz area, cutouts and moving connections affect cost. Compare how much flooring is included under the cabinets and in adjacent rooms.",
    ],
    related: "douche-vitree-rive-sud",
  },
};

export const publicCases = Object.keys(cases);
export function getCase(slug: string, locale: "fr" | "en" = "fr"): PageTemplateData | null {
  if (!Object.hasOwn(cases, slug)) return null;
  const item = cases[slug as keyof typeof cases];
  const i = locale === "en" ? 1 : 0;
  const t = (fr: string, en: string) => (i ? en : fr);
  const name = item.name[i];
  const path = "/chantiers/" + slug;
  const city = item.city === "rive-sud" ? t("Rive-Sud", "South Shore") : "Vaudreuil-Dorion";
  const service = "/services/renovation" + (item.service === "autre" ? "" : "/" + item.service);
  const src = "/images/realisations/" + item.image + ".webp";
  const related = cases[item.related];
  return {
    template: "default",
    metadata: {
      title: name,
      description: t(
        name +
          ". Découvrez le résultat et les mesures à préparer pour un projet semblable avec Dilamco.",
        name +
          ". See the finished project and what to measure for a similar renovation with Dilamco.",
      ),
      path,
      ogImage: {
        url: src,
        alt: name,
        width: item.landscape ? 1800 : 1350,
        height: item.landscape ? 1350 : 1800,
      },
    },
    breadcrumbs: [
      ["/", t("Accueil", "Home")],
      ["/projets", t("Projets", "Projects")],
      [path, name],
    ].map(([url, label]) => ({ name: label, url: SITE.url + localizePath(url, locale) })),
    blocks: [
      {
        id: "hero",
        content: {
          type: "hero",
          variant: "centered",
          props: {
            heading: name,
            description: item.intro[i],
            image: { src, alt: name },
            caption: city,
            actions: [
              {
                label: t("J’ai un projet semblable", "Plan a similar project"),
                href: "#demande",
                variant: "primary",
              },
              {
                label: t("Voir le service", "Explore the service"),
                href: service,
                variant: "ghost",
              },
            ],
          },
        },
      },
      {
        id: "preparer",
        content: {
          type: "faq",
          variant: "accordion",
          props: {
            heading: t("Pour un projet semblable chez vous", "Planning a similar project"),
            items: [
              {
                q: t(
                  "Que faut-il préparer pour la visite ?",
                  "What should I prepare for the visit?",
                ),
                a: item.check[i],
              },
              {
                q: t("Qu’est-ce qui influence le prix ?", "What affects the price?"),
                a: item.costs[i],
              },
            ],
          },
        },
      },
      {
        id: "liens",
        content: {
          type: "grid",
          variant: "link-cards-compact",
          props: {
            heading: t("Dans le même secteur", "In the same area"),
            columns: "2",
            items: [
              { title: related.name[i], href: "/chantiers/" + item.related },
              { title: t("Rénovation · ", "Renovation · ") + city, href: "/zones/" + item.city },
            ],
          },
        },
      },
      {
        id: "demande",
        content: {
          type: "cta",
          variant: "band-quick-form",
          props: {
            heading: t("Décrivez votre projet", "Tell us about your project"),
            intro: t(
              "La référence à cette réalisation accompagnera votre demande.",
              "Your request will include a reference to this project.",
            ),
            service: item.service,
            reference: name,
            submitLabel: t("Demander une visite", "Request a visit"),
          },
        },
      },
    ],
  };
}
