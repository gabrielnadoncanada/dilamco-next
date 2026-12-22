import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zonePointeClairePageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Bathroom remodels & general contractor in Pointe-Claire",
    description:
      "RBQ-licensed general contractor in Pointe-Claire: bathroom remodels, kitchens, basements and additions, with Village heritage permits handled.",
    path: "/zones/pointe-claire",
    ogAlt: "Home renovation in Pointe-Claire by Dilamco",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Service areas", url: SITE.url + "/zones" },
    { name: "Pointe-Claire", url: SITE.url + "/zones/pointe-claire" },
  ],
  service: {
    name: "General contractor in Pointe-Claire",
    description:
      "Home renovation, additions and conversions in Pointe-Claire, including sectors subject to the Site Planning and Architectural Integration by-law, by an RBQ-licensed general contractor.",
    url: SITE.url + "/zones/pointe-claire",
    serviceType: "Residential renovation",
    areaServed: [
      "Pointe-Claire",
      "Pointe-Claire Village",
      "Valois",
      "Cedar Park",
      "Lakeside",
      "Northview",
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
          heading: "Pointe-Claire",
          description:
            "Interior renovations and additions for Pointe-Claire homes, from the old Village to the post-war neighbourhoods.",
          actions: [
            {
              label: "Free quote",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "See bathrooms",
              href: "/services/renovation/salle-de-bain",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-bath-hero-01.webp",
            alt: "Illustration: renovated bathroom in a home",
          },
          facts: [
            {
              label: "Our base",
              value: "Pierrefonds-Roxboro, twenty minutes from Pointe-Claire",
            },
            {
              label: "Where to apply for the permit",
              value: "Planning counter, 451 boul. Saint-Jean",
            },
            {
              label: "Type of homes",
              value: "Older heritage houses and post-war bungalows",
            },
            {
              label: "First reply",
              value: "A call back within 24 to 48 business hours",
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
          heading: "What to know before renovating in Pointe-Claire",
          rows: [
            {
              label: "Older neighbourhoods",
              value:
                "The Village and the lakefront still have stone foundations and original framing.",
            },
            {
              label: "Post-war neighbourhoods",
              value:
                "Cedar Park Heights, Northview, Oneida and Valois were built after 1945.",
            },
            {
              label: "What the city checks",
              value:
                "Elsewhere, the zoning by-law sets the setbacks, the heights and the use allowed on the lot.",
            },
            {
              label: "Common projects",
              value:
                "Redoing a bathroom, opening a kitchen, levelling a floor, adding on at the back.",
            },
          ],
          image: {
            src: "/images/generated/services/service-renovation-project-03.webp",
            alt: "Illustration: interior renovation of an older home",
          },
        },
      },
    },
    {
      id: "salle-de-bain",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Bathroom renovation in Pointe-Claire",
          intro:
            "Our published prices, before tax, and what pushes them up in older houses.",
          items: [
            {
              title: "Powder room",
              description: "from $10,000",
            },
            {
              title: "Full bathroom",
              description: "$15,000 to $35,000, depending on plumbing and tile",
            },
            {
              title: "House built before 1950",
              description: "from $25,000, plumbing and subfloor redone",
            },
            {
              title: "Curbless shower",
              description: "close to $35,000, floor lowered between the joists",
            },
          ],
          actions: [
            {
              label: "Estimate my budget",
              href: "/blogue/cout-renovation-salle-de-bain",
              variant: "primary",
            },
            {
              label: "See bathrooms",
              href: "/services/renovation/salle-de-bain",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/realisations/salle-de-bain-vanite-miroir-del-quartz-01.webp",
            alt: "Quartz vanity and lit mirror, a Dilamco project",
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
          heading: "What an addition costs in Pointe-Claire",
          intro:
            "Greater Montreal market prices for 2026, plus what the City of Pointe-Claire requires when you file the permit.",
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
              title: "Pointe-Claire permit",
              description: "$13 per $1,000, based on at least $1,410 per m² added",
            },
            {
              title: "Deposit",
              description: "$645 if the addition is under half the house, $3,120 otherwise",
            },
            {
              title: "Example",
              description: "on $150,000 of work, the permit comes to $1,950",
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
            alt: "Illustration: extension under construction behind a house",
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
          heading: "Our services in Pointe-Claire",
          items: [
            {
              title: "Bathroom",
              href: "/services/renovation/salle-de-bain",
              description:
                "We replace the original plumbing right back to the water supply line",
              image: {
                src: "/images/realisations/salle-de-bain-douche-italienne-verre-01.webp",
                alt: "Rebuilt bathroom with a glass walk-in shower",
              },
              footerCtaLabel: "See bathrooms",
            },
            {
              title: "Addition",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "We add an extension that meets the appearance criteria of the Village and older sectors",
              image: {
                src: "/images/generated/renovation/renovation-extension-approach-01.webp",
                alt: "Illustration: planning a home addition for a house",
              },
              footerCtaLabel: "See additions",
            },
            {
              title: "Older home",
              href: "/services/renovation",
              description:
                "We survey the levels, the stone foundation and the framing before drawing",
              image: {
                src: "/images/generated/services/service-renovation-hero-01.webp",
                alt: "Illustration: renovation job site",
              },
              footerCtaLabel: "See the service",
            },
            {
              title: "Flooring",
              href: "/services/renovation/plancher",
              description:
                "We rebuild the subfloor and the transitions when the house is a century old",
              image: {
                src: "/images/realisations/plancher-bois-franc-neuf-01.webp",
                alt: "New hardwood floor installed by Dilamco",
              },
              footerCtaLabel: "See flooring",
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
          heading: "Also served near Pointe-Claire",
          columns: "2",
          items: [
            { title: "Dorval", href: "/zones/dorval" },
            { title: "Beaconsfield", href: "/zones/beaconsfield" },
            { title: "Kirkland", href: "/zones/kirkland" },
            {
              title: "Dollard-des-Ormeaux",
              href: "/zones/dollard-des-ormeaux",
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
          heading: "Pointe-Claire questions we get",
          items: [
            {
              q: "Does my project go before a committee in Pointe-Claire?",
              a: "If your house is in the Village or another older sector, yes. A planning committee approves how the work will look before the permit. We check your address at the planning counter before pricing.",
            },
            {
              q: "Does that approval stretch the schedule?",
              a: "Yes. The city judges the project on how it will look, which takes longer than an ordinary application. That delay appears in the schedule at quote time, never mid-job.",
            },
            {
              q: "Do you renovate older homes in Pointe-Claire Village?",
              a: "We do. We first survey the floor levels, the stone foundation and the systems added over the years. The budget carries a margin for whatever shows up once the walls are open.",
            },
            {
              q: "What does a bathroom cost in Pointe-Claire?",
              a: "In a pre-1950 house, the plumbing and the subfloor cost as much as the finishes. A mandate starts near $25,000 and the scope is set after the survey. The estimate is free.",
            },
            {
              q: "What does an addition permit cost in Pointe-Claire?",
              a: "$13 per $1,000 of work, calculated on at least $1,410 per m² added. The deposit is $645 if the addition is under half the house's floor area, $3,120 otherwise. Past one third more floor area, the plans must carry the seal of an architect or a technologist.",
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
          heading: "A project in Pointe-Claire?",
          intro:
            "We confirm which rules apply at your address, then we price the work.",
          city: "Pointe-Claire",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
