import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const pageEn: PageTemplateData = {
  template: "default",
  metadata: {
    title: "Residential renovation projects",
    description:
      "Renovations delivered by Dilamco: kitchens, bathrooms, floors, staircases and interior finishing. RBQ-licensed general contractor since 2004.",
    path: "/projets",
    ogAlt: "Dilamco projects",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Projects", url: SITE.url + "/projets" },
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
            alt: "Renovated white kitchen with stainless steel appliances",
          },
          heading: "Our residential renovation projects",
          description:
            "Kitchens, bathrooms, floors and finishing, run from permit to handover.",
          actions: [
            {
              label: "Request a quote",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "See our process",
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
          heading: "Browse the projects by room",
          items: [
            {
              title: "Kitchens",
              href: "/projets/cuisine",
              footerCtaLabel: "View kitchens",
              image: {
                src: "/images/generated/spaces/espaces-card-cuisine-01.webp",
                alt: "Kitchen renovation projects",
              },
            },
            {
              title: "Bathrooms & vanities",
              href: "/projets/salle-de-bain",
              footerCtaLabel: "View bathrooms",
              image: {
                src: "/images/generated/spaces/espaces-card-bath-01.webp",
                alt: "Bathroom renovation projects",
              },
            },
            {
              title: "Walk-in closets & storage",
              href: "/projets/walk-in",
              footerCtaLabel: "View walk-ins",
              image: {
                src: "/images/generated/spaces/espaces-card-walkin-01.webp",
                alt: "Walk-in closet and storage projects",
              },
            },
            {
              title: "Laundry rooms",
              href: "/projets/salle-de-lavage",
              footerCtaLabel: "View laundry rooms",
              image: {
                src: "/images/generated/spaces/espaces-card-laundry-01.webp",
                alt: "Laundry room projects",
              },
            },
            {
              title: "Commercial",
              href: "/projets/commercial",
              footerCtaLabel: "View commercial",
              image: {
                src: "/images/generated/spaces/espaces-card-commercial-01.webp",
                alt: "Commercial fit-out projects",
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
          heading: "A few completed job sites",
          tiles: [
            {
              kind: "image",
              span: "wide",
              image: {
                src: "/images/realisations/salle-de-bain-douche-italienne-verre-01.webp",
                alt: "Renovated bathroom with a glass walk-in shower",
              },
              caption: "Bathroom redone, South Shore",
              href: "/zones/rive-sud",
            },
            {
              kind: "image",
              span: "tall",
              image: {
                src: "/images/realisations/escalier-rampe-verre-finition-interieure-01.webp",
                alt: "Rebuilt staircase with a glass railing",
              },
              caption: "Staircase redone, Vaudreuil-Dorion",
              href: "/zones/vaudreuil-dorion",
            },
            {
              kind: "image",
              image: {
                src: "/images/realisations/plancher-bois-franc-neuf-01.webp",
                alt: "New hardwood floor in a renovated room",
              },
              caption: "Hardwood floor, Vaudreuil-Dorion",
              href: "/zones/vaudreuil-dorion",
            },
            {
              kind: "image",
              image: {
                src: "/images/realisations/cuisine-blanche-ilot-quartz-01.webp",
                alt: "Renovated white kitchen with a quartz island",
              },
              caption: "Kitchen with an island, South Shore",
              href: "/zones/rive-sud",
            },
            {
              kind: "text",
              title: "Something similar in mind?",
              description:
                "Send us your photos and measurements and we will give you a price range.",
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
          heading: "You have a project of the same kind",
          intro: "Every project above started with a free site visit.",
          actions: [
            {
              label: "Request a quote",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "See our renovations",
              href: "/services/renovation",
              variant: "ghost",
            },
          ],
        },
      },
    },
  ],
};
