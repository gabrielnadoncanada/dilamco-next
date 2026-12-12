import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const page: PageTemplateData = {
  template: "default",
  metadata: {
    title: "Réalisations en rénovation résidentielle",
    description:
      "Rénovations livrées par Dilamco : cuisines, salles de bain, planchers, escaliers et finition intérieure. Entrepreneur général licencié RBQ depuis 2004.",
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
      id: "categories",
      content: {
        type: "grid",
        variant: "image-cards-slider-lightbox",
        props: {
          heading: "Voir les projets par type de pièce",
          items: [
            {
              title: "Cuisines",
              href: "/projets/cuisine",
              footerCtaLabel: "Voir les cuisines",
              image: {
                src: "/images/generated/spaces/espaces-card-cuisine-01.webp",
                alt: "Projets de rénovation de cuisine",
              },
            },
            {
              title: "Salles de bain & vanités",
              href: "/projets/salle-de-bain",
              footerCtaLabel: "Voir les salles de bain",
              image: {
                src: "/images/generated/spaces/espaces-card-bath-01.webp",
                alt: "Projets de rénovation de salle de bain",
              },
            },
            {
              title: "Walk-in & rangement",
              href: "/projets/walk-in",
              footerCtaLabel: "Voir les walk-in",
              image: {
                src: "/images/generated/spaces/espaces-card-walkin-01.webp",
                alt: "Projets de walk-in et de rangement",
              },
            },
            {
              title: "Salles de lavage",
              href: "/projets/salle-de-lavage",
              footerCtaLabel: "Voir les salles de lavage",
              image: {
                src: "/images/generated/spaces/espaces-card-laundry-01.webp",
                alt: "Projets de salle de lavage",
              },
            },
            {
              title: "Commercial",
              href: "/projets/commercial",
              footerCtaLabel: "Voir le commercial",
              image: {
                src: "/images/generated/spaces/espaces-card-commercial-01.webp",
                alt: "Projets d'aménagement commercial",
              },
            },
          ],
        },
      },
    },

    {
      id: "galerie",
      content: {
        type: "grid",
        variant: "bento",
        props: {
          heading: "Quelques chantiers qu'on a livrés",
          tiles: [
            {
              kind: "image",
              span: "wide",
              image: {
                src: "/images/realisations/salle-de-bain-douche-italienne-verre-01.webp",
                alt: "Salle de bain rénovée avec douche à l'italienne vitrée",
              },
              caption: "Salle de bain refaite, Rive-Sud",
              href: "/zones/rive-sud",
            },
            {
              kind: "image",
              span: "tall",
              image: {
                src: "/images/realisations/escalier-rampe-verre-finition-interieure-01.webp",
                alt: "Escalier refait avec rampe en verre",
              },
              caption: "Escalier refait, Vaudreuil-Dorion",
              href: "/zones/vaudreuil-dorion",
            },
            {
              kind: "image",
              image: {
                src: "/images/realisations/plancher-bois-franc-neuf-01.webp",
                alt: "Plancher de bois franc neuf dans une pièce rénovée",
              },
              caption: "Bois franc posé, Vaudreuil-Dorion",
              href: "/zones/vaudreuil-dorion",
            },
            {
              kind: "image",
              image: {
                src: "/images/realisations/cuisine-blanche-ilot-quartz-01.webp",
                alt: "Cuisine blanche rénovée avec îlot en quartz",
              },
              caption: "Cuisine avec îlot, Rive-Sud",
              href: "/zones/rive-sud",
            },
            {
              kind: "text",
              title: "Un projet semblable ?",
              description:
                "Envoyez-nous vos photos et vos mesures, on vous donne un ordre de prix.",
              href: "/contact",
            },
          ],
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
