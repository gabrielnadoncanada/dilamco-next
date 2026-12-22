import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneVaudreuilDorionPageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Home renovation contractor in Vaudreuil-Dorion",
    description:
      "RBQ-licensed general contractor in Vaudreuil-Dorion: renovating 2000s homes, finishing basements, permits filed with the City's permits division.",
    path: "/zones/vaudreuil-dorion",
    ogAlt: "Residential renovation in Vaudreuil-Dorion by Dilamco",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Service areas", url: SITE.url + "/zones" },
    { name: "Vaudreuil-Dorion", url: SITE.url + "/zones/vaudreuil-dorion" },
  ],
  service: {
    name: "General contractor in Vaudreuil-Dorion",
    description:
      "Turnkey residential renovation in Vaudreuil-Dorion and Vaudreuil-Soulanges: scoping, municipal permits, trade coordination and execution by an RBQ-licensed general contractor.",
    url: SITE.url + "/zones/vaudreuil-dorion",
    serviceType: "Residential renovation",
    areaServed: [
      "Vaudreuil-Dorion",
      "Dorion",
      "Harwood",
      "Cité-des-Jeunes",
      "Hudson",
      "Saint-Lazare",
      "Vaudreuil-Soulanges",
    ],
  },
  blocks: [
    {
      id: "hero",
      content: {
        type: "hero",
        variant: "zone",
        props: {
          eyebrow: "General contractor in",
          heading: "Vaudreuil-Dorion",
          description:
            "Basement finishing, kitchens and additions for Vaudreuil-Dorion homes, from a licensed general contractor.",
          actions: [
            {
              label: "Request a quote",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "See our projects",
              href: "/projets",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/home/home-hero-premium-kitchen-01.webp",
            alt: "Illustration: rebuilt kitchen in a recent home",
          },
          facts: [
            {
              label: "Our base",
              value: "Pierrefonds-Roxboro, thirty minutes on Highway 40",
            },
            {
              label: "Where to apply for the permit",
              value: "Permits and inspections division, 450 455-3371",
            },
            {
              label: "Type of homes",
              value: "Houses from 2000 to 2020, plus old Dorion before 1960",
            },
            {
              label: "First reply",
              value: "We get back to you in 24 to 48 business hours",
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
          heading: "What to know before renovating in Vaudreuil-Dorion",
          rows: [
            {
              label: "Age of the neighbourhoods",
              value:
                "The newer areas date from 2000 to 2020 and come with entry-level original finishes.",
            },
            {
              label: "What is different here",
              value:
                "Many recent houses were handed over with a basement that was never finished.",
            },
            {
              label: "Common projects",
              value:
                "Finishing a basement, redoing a kitchen, adding a room or a garage.",
            },
          ],
          image: {
            src: "/images/generated/spaces/space-sous-sol-rangement-01.webp",
            alt: "Illustration: finished basement with storage in a home",
          },
        },
      },
    },
    {
      id: "prix-agrandissement",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "What an addition costs in Vaudreuil-Dorion",
          intro:
            "Greater Montreal market prices for 2026 and the fee set by the City's by-law 1709.",
          items: [
            {
              title: "One-storey extension",
              description: "$125,000 to $200,000, from 12 x 12 to 12 x 25 ft",
            },
            {
              title: "Adding a storey",
              description: "$175 to $400 per sq. ft., if the foundation can carry it",
            },
            {
              title: "Vaudreuil-Dorion permit",
              description: "$3.50 per m² of floor added, $200 minimum",
            },
            {
              title: "Example",
              description: "a 60 m² extension pays $210 for the permit",
            },
            {
              title: "Filing",
              description: "online only, no permit handed out at the counter",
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
            src: "/images/generated/renovation/renovation-extension-approach-01.webp",
            alt: "Illustration: addition plans on a table",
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
          heading: "Our services in Vaudreuil-Dorion",
          items: [
            {
              title: "Basement finishing",
              href: "/services/renovation/sous-sol",
              description:
                "We finish the bare basement the builder handed over",
              image: {
                src: "/images/generated/spaces/space-sous-sol-bibliotheque-bureau-01.webp",
                alt: "Illustration: basement turned into an office in a home",
              },
              footerCtaLabel: "See the service",
            },
            {
              title: "Kitchen renovation",
              href: "/services/renovation/cuisine",
              description:
                "We replace the original cabinets of a 2008 house and rework the island",
              image: {
                src: "/images/generated/spaces/espaces-featured-cuisine-project-01.webp",
                alt: "Illustration: island replacing the original kitchen of a recent house",
              },
              footerCtaLabel: "See kitchens",
            },
            {
              title: "Home addition",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "We add a room or a garage, permit fees included in the price",
              image: {
                src: "/images/generated/renovation/renovation-extension-hero-01.webp",
                alt: "Illustration: addition blended into a house",
              },
              footerCtaLabel: "See the service",
            },
          ],
        },
      },
    },
    {
      id: "realisations",
      content: {
        type: "grid",
        variant: "bento",
        props: {
          heading: "Projects we delivered in Vaudreuil-Dorion and Hudson",
          tiles: [
            {
              kind: "image",
              href: "/chantiers/salle-de-bain-vaudreuil-dorion",
              span: "tall",
              image: {
                src: "/images/realisations/salle-de-bain-douche-coulissante-vaudreuil-dorion-01.webp",
                alt: "Sliding glass shower doors in a Vaudreuil-Dorion bathroom",
              },
              caption: "Bathroom with a glass shower",
            },
            {
              kind: "image",
              href: "/chantiers/douche-hudson",
              span: "tall",
              image: {
                src: "/images/realisations/salle-de-bain-douche-pierre-claire-01.webp",
                alt: "Light stone-look tile shower in a Hudson home",
              },
              caption: "Stone-look shower in Hudson",
            },
            {
              kind: "image",
              href: "/chantiers/bois-franc-vaudreuil-dorion",
              image: {
                src: "/images/realisations/plancher-bois-franc-neuf-01.webp",
                alt: "Hardwood floor installed in a Vaudreuil-Dorion house",
              },
              caption: "Hardwood floor",
            },
            {
              kind: "image",
              href: "/chantiers/bois-franc-vaudreuil-dorion",
              image: {
                src: "/images/realisations/plancher-bois-franc-chambre-vaudreuil-dorion-01.webp",
                alt: "The same hardwood in a second room, with white baseboards",
              },
              caption: "Hardwood, second room",
            },
            {
              kind: "text",
              title: "See all our projects",
              description: "Our projects on the South Shore, in Saint-Laurent and in Montreal.",
              href: "/projets",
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
          heading: "Neighbouring towns we serve",
          columns: "3",
          items: [
            {
              title: "Beaconsfield",
              href: "/zones/beaconsfield",
            },
            {
              title: "Kirkland",
              href: "/zones/kirkland",
            },
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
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
          heading: "Vaudreuil-Dorion questions we get",
          items: [
            {
              q: "What does a home addition cost in Vaudreuil-Dorion?",
              a: "For a one-storey extension of 12 x 12 to 12 x 25 ft on a foundation, plan on $125,000 to $200,000, based on Montreal-area market prices in 2026. Adding a full storey is priced by the square foot instead. The firm price is written after the visit.",
            },
            {
              q: "How do you obtain a permit in Vaudreuil-Dorion?",
              a: "Through the permits and inspections division. The City recommends applying online, where the required document list is shown. No permit is handed over on the spot and the invoice is paid before release.",
            },
            {
              q: "What does a Vaudreuil-Dorion permit cost?",
              a: "To extend a house, by-law 1709 sets $3.50 per m² of added floor area, at least $200: a 60 m² addition therefore costs $210 in permit fees. Other work has its own rate. The amount goes into our price, and the permits and inspections division answers at 450 455-3371.",
            },
            {
              q: "Are the planning rules changing right now?",
              a: "Yes. The urban plan and its by-laws are under review, and the Harwood corridor has a special programme updated on 12 November 2025. We confirm the rules at the time of your project.",
            },
            {
              q: "Why are so many basements here left unfinished?",
              a: "Areas built between 2000 and 2020 were often handed over with a bare basement. The headroom, the exit route, the drainage and the fire separation are checked before the rooms are drawn.",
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
          heading: "A project in Vaudreuil-Dorion?",
          intro:
            "Send us the address and the list of work you would like done.",
          city: "Vaudreuil-Dorion",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
