import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";
import { caseCards } from "@/data/page-builder/case-pages";

export const page: PageTemplateData = {
  template: "default",
  metadata: {
    title: "Réalisations en rénovation résidentielle",
    description:
      "Huit chantiers de Dilamco, un par page : cuisines, salles de bain et planchers, avec la ville, les photos et les travaux. Licence RBQ depuis 2004.",
    path: "/projets",
    ogAlt: "Réalisations Dilamco",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Projets", url: SITE.url + "/projets" },
  ],
  blocks: [
    {
      id: "hero",
      frame: { divider: "bottom" },
      content: {
        type: "hero",
        variant: "centered",
        props: {
          image: {
            src: "/images/realisations/cuisine-blanche-electros-inox-01.webp",
            alt: "Cuisine blanche rénovée avec électroménagers en inox",
          },
          heading: "Nos réalisations en rénovation résidentielle",
          description:
            "Cuisines, salles de bain, planchers et finition, menés du permis à la livraison.",
          actions: [
            {
              label: "Demander une soumission",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Voir notre processus",
              href: "/processus",
              variant: "ghost",
            },
          ],
        },
      },
    },

    {
      id: "galerie",
      content: {
        type: "grid",
        variant: "image-cards-meta",
        props: {
          heading: "Nos chantiers, un par page",
          items: caseCards("fr"),
        },
      },
    },

    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-split-actions",
        props: {
          heading: "Vous avez un projet du même genre",
          intro: "Chaque projet ci-dessus a commencé par une visite gratuite.",
          actions: [
            {
              label: "Demander une soumission",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Voir nos rénovations",
              href: "/services/renovation",
              variant: "ghost",
            },
          ],
        },
      },
    },
  ],
};
