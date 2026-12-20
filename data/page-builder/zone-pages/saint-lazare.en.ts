// Sources: see saint-lazare.ts (consulted 2026-12-20).

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneSaintLazarePageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Home Additions in Saint-Lazare",
    description:
      "Home additions in Saint-Lazare: extension, garage or extra storey, with the permit and tree-cutting certificate filed for you. Basements and kitchens too.",
    path: "/zones/saint-lazare",
    ogAlt: "Home addition in Saint-Lazare by Dilamco",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Service areas", url: SITE.url + "/zones" },
    { name: "Saint-Lazare", url: SITE.url + "/zones/saint-lazare" },
  ],
  service: {
    name: "General contractor in Saint-Lazare",
    description:
      "Home additions and residential renovation in Saint-Lazare, in Vaudreuil-Soulanges, by an RBQ-licensed general contractor based in Pierrefonds-Roxboro.",
    url: SITE.url + "/zones/saint-lazare",
    serviceType: "Home addition",
    areaServed: [
      "Saint-Lazare",
      "Chemin Sainte-Angélique",
      "Vaudreuil-Soulanges",
      "Vaudreuil-Dorion",
      "Hudson",
    ],
  },
  blocks: [
    {
      id: "hero",
      content: {
        type: "hero",
        variant: "zone",
        props: {
          eyebrow: "Home additions in",
          heading: "Saint-Lazare",
          description:
            "An extension, a garage or an added storey in Saint-Lazare, by a licensed general contractor already working in Vaudreuil-Soulanges.",
          actions: [
            {
              label: "Request a quote",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "See home additions",
              href: "/services/renovation/agrandissement-de-maison",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-hero-01.webp",
            alt: "Addition to a single-family house in Saint-Lazare",
          },
          facts: [
            {
              label: "Our base",
              value: "Pierrefonds-Roxboro, about thirty minutes on Highway 40",
            },
            {
              label: "Where to apply for the permit",
              value: "Urban planning service, 450 424-8000, ext. 242",
            },
            {
              label: "Type of homes",
              value: "Mostly single-family houses built since the 1990s",
            },
            {
              label: "First reply",
              value: "We get back to you within 24 to 48 business hours",
            },
          ],
        },
      },
    },
    {
      id: "fiche",
      content: {
        type: "split",
        variant: "fact-sheet",
        props: {
          heading: "What to know before adding on in Saint-Lazare",
          rows: [
            {
              label: "Character of the town",
              value:
                "Saint-Lazare keeps a country feel: the town has around 3,500 horses.",
            },
            {
              label: "Trees on the lot",
              value:
                "Cutting a tree to make room for the extension needs a tree-cutting certificate.",
            },
            {
              label: "Before drawing",
              value:
                "The City asks you to check the rules that apply with its urban planning service.",
            },
            {
              label: "Common projects",
              value:
                "Adding an extension or a garage, finishing a basement, redoing a kitchen.",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-approach-01.webp",
            alt: "Planning an addition on a Saint-Lazare lot",
          },
        },
      },
    },
    {
      id: "agrandissement",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "What an addition costs in Saint-Lazare",
          intro:
            "Greater Montreal market prices for 2026, then the steps to plan with the City.",
          items: [
            {
              title: "One-storey extension",
              description: "$125,000 to $200,000, from 12 x 12 to 12 x 25 ft",
            },
            {
              title: "Two-storey extension",
              description: "$150,000 to $260,000, same footprint on two levels",
            },
            {
              title: "Adding a storey",
              description: "$175 to $400 per sq. ft., if the foundation can carry it",
            },
            {
              title: "Permit",
              description: "requested from the urban planning service, often online",
            },
            {
              title: "Trees to cut",
              description: "a tree-cutting certificate comes on top of the permit",
            },
          ],
          actions: [
            {
              label: "See home additions",
              href: "/services/renovation/agrandissement-de-maison",
              variant: "primary",
            },
            {
              label: "Permits by city",
              href: "/blogue/permis-agrandissement-maison",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/services/service-renovation-project-02.webp",
            alt: "Extension under construction behind a Saint-Lazare house",
          },
        },
      },
    },
    {
      id: "services",
      content: {
        type: "grid",
        variant: "image-cards-slider",
        props: {
          heading: "Our services in Saint-Lazare",
          items: [
            {
              title: "Home addition",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "We add a room or a garage while working around the trees on the lot",
              image: {
                src: "/images/generated/services/service-renovation-project-03.webp",
                alt: "Addition built onto a Saint-Lazare house",
              },
              footerCtaLabel: "See home additions",
            },
            {
              title: "Basement finishing",
              href: "/services/renovation/sous-sol",
              description:
                "We turn the basement of a 1990s house into rooms you can live in",
              image: {
                src: "/images/generated/spaces/space-sous-sol-rangement-01.webp",
                alt: "Finished basement in a Saint-Lazare house",
              },
              footerCtaLabel: "See the service",
            },
            {
              title: "Kitchen renovation",
              href: "/services/renovation/cuisine",
              description:
                "We open the original kitchen to the dining room and redo the finishes",
              image: {
                src: "/images/generated/home/home-featured-cuisine-project-01.webp",
                alt: "Kitchen redone in a Saint-Lazare house",
              },
              footerCtaLabel: "See kitchens",
            },
          ],
        },
      },
    },
    {
      id: "voisins",
      content: {
        type: "grid",
        variant: "link-cards-compact",
        props: {
          heading: "Also served near Saint-Lazare",
          columns: "3",
          items: [
            {
              title: "Vaudreuil-Dorion",
              href: "/zones/vaudreuil-dorion",
            },
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
            },
            {
              title: "Beaconsfield",
              href: "/zones/beaconsfield",
            },
          ],
        },
      },
    },
    {
      id: "faq",
      content: {
        type: "faq",
        variant: "accordion",
        props: {
          heading: "Saint-Lazare questions we get",
          items: [
            {
              q: "Where do I apply for an addition permit in Saint-Lazare?",
              a: "At the City's urban planning service, 450 424-8000, ext. 242. Some applications can be filed online. We prepare the file, submit it and answer the City's questions until the permit is issued.",
            },
            {
              q: "Do I need a certificate to cut trees in Saint-Lazare?",
              a: "Yes, if the addition means taking down trees. We spot the trees involved when we place the extension on the lot, so the certificate request goes in with the permit application.",
            },
            {
              q: "How much does a home addition cost in Saint-Lazare?",
              a: "In Greater Montreal in 2026, a one-storey extension runs $125,000 to $200,000 and an added storey $175 to $400 per sq. ft. The City's permit fees come on top and are included in our quote.",
            },
            {
              q: "Do you really come out to Saint-Lazare?",
              a: "Yes. Our office is in Pierrefonds-Roxboro, about thirty minutes away on Highway 40, and we have already delivered projects in Vaudreuil-Dorion and Hudson.",
            },
          ],
        },
      },
    },
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "An addition in Saint-Lazare?",
          intro:
            "Tell us what you want to add and the size of the lot. We book the visit.",
          city: "Saint-Lazare",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
