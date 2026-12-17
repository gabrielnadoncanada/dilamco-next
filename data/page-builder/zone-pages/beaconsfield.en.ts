import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneBeaconsfieldPageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Renovation & general contractor in Beaconsfield",
    description:
      "RBQ-licensed renovation contractor in Beaconsfield: bathrooms, additions, kitchens and basements, with zoning by-law 720 and tree permits handled.",
    path: "/zones/beaconsfield",
    ogAlt: "Home renovation in Beaconsfield by Dilamco",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Service areas", url: SITE.url + "/zones" },
    { name: "Beaconsfield", url: SITE.url + "/zones/beaconsfield" },
  ],
  service: {
    name: "General contractor in Beaconsfield",
    description:
      "Major home renovation, additions, kitchens, bathrooms and basements in Beaconsfield, by an RBQ-licensed West Island general contractor.",
    url: SITE.url + "/zones/beaconsfield",
    serviceType: "Residential renovation",
    areaServed: [
      "Beaconsfield",
      "Beaurepaire",
      "Kensington Gardens",
      "Forest Garden",
      "Drummond Park",
      "Beacon Hill",
      "Sherwood",
      "West Island",
      "Montréal",
    ],
  },
  blocks: [
    {
      id: "hero",
      frame: { divider: "bottom" },
      content: {
        type: "hero",
        variant: "zone",
        props: {
          eyebrow: "General contractor in",
          heading: "Beaconsfield",
          description:
            "Major renovations and additions for Beaconsfield homes, on wooded lots where tree felling is regulated.",
          actions: [
            {
              label: "Free quote",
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
            src: "/images/generated/spaces/espaces-hero-overview-01.webp",
            alt: "Renovated interior of a Beaconsfield home",
          },
          facts: [
            {
              label: "Our base",
              value: "Pierrefonds-Roxboro, twenty-five minutes away",
            },
            {
              label: "Where to apply for the permit",
              value: "City planning department, 514 428-4430",
            },
            {
              label: "Type of homes",
              value: "Houses from 1951 to 1963, on wooded lots",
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
          heading: "What we know about Beaconsfield homes",
          rows: [
            {
              label: "Age of the neighbourhoods",
              value:
                "Kensington Gardens dates from 1951, Drummond Park from 1955 and Sherwood from 1963.",
            },
            {
              label: "The original village",
              value:
                "Beaurepaire, near the station, has been settled since 1925 and its houses are older.",
            },
            {
              label: "Common projects",
              value:
                "Taking a house back to the studs, redoing a kitchen or bathroom, adding on at the back.",
            },
          ],
          image: {
            src: "/images/generated/spaces/espaces-card-cuisine-01.webp",
            alt: "Kitchen rebuilt in a Beaconsfield home",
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
          heading: "What an addition costs in Beaconsfield",
          intro:
            "Greater Montreal market prices for 2026, plus the fees the City of Beaconsfield charges to add on.",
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
              title: "Beaconsfield permit",
              description: "$14.75 per $1,000 of work, $200 minimum",
            },
            {
              title: "Refundable deposit",
              description: "$2,500, returned once the conditions are met",
            },
            {
              title: "Visible from the street",
              description: "$600 design review and at least four months",
            },
            {
              title: "Example",
              description: "on $150,000 of work, the permit comes to $2,212.50",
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
            alt: "Extension under construction on a wooded Beaconsfield lot",
          },
        },
      },
    },
    {
      id: "preparation",
      content: {
        type: "cta",
        variant: "interactive-split",
        props: {
          view: "checklist",
          heading: "Plan your home addition in Beaconsfield",
          city: "Beaconsfield"
        }
      }
    },
    {
      id: "services",
      content: {
        type: "grid",
        variant: "image-cards-slider",
        props: {
          heading: "Our services in Beaconsfield",
          items: [
            {
              title: "Major renovation",
              href: "/services/renovation",
              description:
                "We take a 1955 house back and rebuild it in a single sequence",
              image: {
                src: "/images/generated/services/service-renovation-project-01.webp",
                alt: "Major renovation of a Beaconsfield house",
              },
              footerCtaLabel: "See the service",
            },
            {
              title: "Addition",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "We place the addition around the trees the city by-law protects",
              image: {
                src: "/images/generated/renovation/renovation-extension-approach-01.webp",
                alt: "Planning an addition on a wooded Beaconsfield lot",
              },
              footerCtaLabel: "See additions",
            },
            {
              title: "Bathroom",
              href: "/services/renovation/salle-de-bain",
              description:
                "We vent the exhaust outdoors rather than into the attic",
              image: {
                src: "/images/generated/spaces/space-bath-hero-01.webp",
                alt: "Bathroom renovated in a Beacon Hill home",
              },
              footerCtaLabel: "See bathrooms",
            },
            {
              title: "Roofing",
              href: "/services/renovation/toiture",
              description:
                "In homes built from 1951 to 1963, we redo the roof and the attic together",
              image: {
                src: "/images/generated/renovation/renovation-toiture-approach-01.webp",
                alt: "Roof replacement in a Beaconsfield neighbourhood",
              },
              footerCtaLabel: "See roofing",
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
          heading: "Also served near Beaconsfield",
          columns: "3",
          items: [
            { title: "Kirkland", href: "/zones/kirkland" },
            { title: "Pointe-Claire", href: "/zones/pointe-claire" },
            { title: "Dorval", href: "/zones/dorval" },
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
          heading: "Beaconsfield questions we get",
          items: [
            {
              q: "Can I fell a tree to build an addition in Beaconsfield?",
              a: "Only with a permit. A tree standing less than three metres from the planned structure may be felled, but only if the building cannot be placed elsewhere on the lot.",
            },
            {
              q: "What does the Beaconsfield tree permit cost?",
              a: "A $500 deposit covers the first five trees, then $100 per additional tree. The city refunds that deposit once the trees are replaced under the conditions of the by-law.",
            },
            {
              q: "Does the zoning by-law limit my addition in Beaconsfield?",
              a: "Yes. It says where the building can sit, which setbacks apply and how high you may go, in its 1 August 2025 version. The planning advisers confirm what your zone allows before anything is drawn.",
            },
            {
              q: "Is it better to renovate in stages in Beaconsfield?",
              a: "Rarely. In neighbourhoods built between 1951 and 1963, the roof, the windows, the plumbing and the wiring reach end of life together. Doing it all at once avoids paying twice to set up the site.",
            },
            {
              q: "What does an addition permit cost in Beaconsfield, and how long does it take?",
              a: "$14.75 per $1,000 of work, at least $200, plus a $2,500 deposit. An addition visible from the street also goes before the committee that reviews the look of the work: a $600 study fee and at least four months, according to the City. Otherwise, allow one month from March to September and two weeks from October to February.",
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
          heading: "A project in Beaconsfield?",
          intro:
            "We survey the lot, the trees and the house before giving you a price.",
          city: "Beaconsfield",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
