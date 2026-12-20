import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";
import { caseCards } from "@/data/page-builder/case-pages";

export const pageEn: PageTemplateData = {
  template: "default",
  metadata: {
    title: "Residential renovation projects",
    description:
      "Eight Dilamco projects, one page each: kitchens, bathrooms and floors, with the city, photos and the work done. RBQ-licensed since 2004.",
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
      id: "galerie",
      content: {
        type: "grid",
        variant: "image-cards-meta",
        props: {
          heading: "Our projects, one page each",
          items: caseCards("en"),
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
