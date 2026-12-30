import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";
import { caseLinks } from "@/data/page-builder/case-pages";

export const zoneSaintLaurentPageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "General Contractor in Saint-Laurent, Duplex Renovation",
    description:
      "RBQ-licensed general contractor in Saint-Laurent: duplex and plex renovations, Bois-Franc condos, borough permits handled, one accountable lead.",
    path: "/zones/saint-laurent",
    ogAlt: "Residential renovation in Saint-Laurent by Dilamco",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Service areas", url: SITE.url + "/zones" },
    { name: "Saint-Laurent", url: SITE.url + "/zones/saint-laurent" },
  ],
  service: {
    name: "General contractor in Saint-Laurent",
    description:
      "Residential renovation in Saint-Laurent: post-war duplexes and plexes, bungalows, newer Bois-Franc and Nouveau-Saint-Laurent condos, borough permits and full coordination.",
    url: SITE.url + "/zones/saint-laurent",
    serviceType: "Residential renovation",
    areaServed: [
      "Saint-Laurent",
      "Bois-Franc",
      "Nouveau-Saint-Laurent",
      "Norgate",
      "Côte-Vertu",
      "Chameran",
      "Old Saint-Laurent",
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
          heading: "Saint-Laurent",
          description:
            "Renovations for Saint-Laurent duplexes, bungalows and condos, from a licensed West Island general contractor.",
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
            src: "/images/generated/renovation/renovation-bath-hero-01.webp",
            alt: "Illustration: bathroom rebuilt in a plex",
          },
          facts: [
            {
              label: "Our base",
              value: "Pierrefonds-Roxboro, twenty minutes on Highway 40",
            },
            {
              label: "Where to apply for the permit",
              value: "Permits division, 777 Marcel-Laurin Boulevard",
            },
            {
              label: "Type of homes",
              value: "Post-war plexes and condos built since 1990",
            },
            {
              label: "First reply",
              value: "We come back to you within 24 to 48 business hours",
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
          heading: "Saint-Laurent homes, in brief",
          rows: [
            {
              label: "Age of the neighbourhoods",
              value:
                "The plexes date from 1949 to 1955, the Bois-Franc condos from the 1990s.",
            },
            {
              label: "What to watch for",
              value:
                "Plexes share plumbing stacks and party walls between the units.",
            },
            {
              label: "Common projects",
              value:
                "Redoing a bathroom, opening a kitchen, soundproofing between two units.",
            },
          ],
          image: {
            src: "/images/generated/spaces/espaces-card-bath-01.webp",
            alt: "Illustration: renovated bathroom on the upper floor of a duplex",
          },
        },
      },
    },
    {
      id: "duplex",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Duplex renovation in Saint-Laurent",
          intro:
            "Our published prices by room, before tax, for one unit or for both.",
          items: [
            {
              title: "Between the two units",
              description: "plumbing stacks, party walls and soundproofing, checked before we draw anything",
            },
            {
              title: "Bathroom",
              description: "$15,000 to $35,000 for a full bathroom",
            },
            {
              title: "Kitchen",
              description: "$25,000 to $50,000, with the layout kept as is",
            },
            {
              title: "Duplex basement",
              description: "$40,000 to $80,000, depending on headroom and finishes",
            },
          ],
          actions: [
            {
              label: "Have my duplex assessed",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "See the project",
              href: "/chantiers/salle-de-bain-saint-laurent",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/realisations/salle-de-bain-marbre-meuble-lavabo-flottant-01.webp",
            alt: "Double vanity and freestanding tub, a Dilamco project in Saint-Laurent",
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
          heading: "Our services in Saint-Laurent",
          items: [
            {
              title: "Bathroom",
              href: "/services/renovation/salle-de-bain",
              description:
                "We locate the plex's shared plumbing stack before moving any drain",
              image: {
                src: "/images/generated/spaces/space-bath-project-02.webp",
                alt: "Illustration: bathroom rebuilt in an apartment",
              },
              footerCtaLabel: "See bathrooms",
            },
            {
              title: "Kitchen",
              href: "/services/renovation/cuisine",
              description:
                "We check the structure before opening a bungalow's closed kitchen",
              image: {
                src: "/images/generated/spaces/space-cuisine-project-01.webp",
                alt: "Illustration: open kitchen in a bungalow",
              },
              footerCtaLabel: "See kitchens",
            },
            {
              title: "Basement",
              href: "/services/renovation/sous-sol",
              description:
                "We measure the headroom and the exit route under a duplex",
              image: {
                src: "/images/generated/spaces/space-sous-sol-hero-01.webp",
                alt: "Illustration: basement turned into living space under a duplex",
              },
              footerCtaLabel: "See basements",
            },
          ],
        },
      },
    },
    {
      id: "chantiers",
      content: {
        type: "grid",
        variant: "link-cards-compact",
        props: {
          heading: "A project we delivered in Saint-Laurent",
          columns: "2",
          items: caseLinks("saint-laurent", "en"),
        },
      },
    },
    {
      id: "voisins",
      content: {
        type: "grid",
        variant: "link-cards-compact",
        props: {
          heading: "Also served near Saint-Laurent",
          columns: "3",
          items: [
            {
              title: "Ahuntsic-Cartierville",
              href: "/zones/ahuntsic-cartierville",
            },
            {
              title: "Dorval",
              href: "/zones/dorval",
            },
            {
              title: "Dollard-des-Ormeaux",
              href: "/zones/dollard-des-ormeaux",
            },
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
            },
            {
              title: "Laval",
              href: "/zones/laval",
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
          heading: "Saint-Laurent questions we get",
          items: [
            {
              q: "What does a home addition cost in Saint-Laurent?",
              a: "At 2026 Montreal-area market prices, a one-storey extension costs $125,000 to $200,000, and adding a storey $175 to $400 per sq. ft. if the foundation allows it. The zoning of your address decides first what is allowed, and we read it before pricing.",
            },
            {
              q: "How do you file a permit application in Saint-Laurent?",
              a: "Online, with a City digital services account, or at the counter of the permits and inspections division, 777 Marcel-Laurin Boulevard. We build the file and we follow it through.",
            },
            {
              q: "Do you work on the Norgate plexes?",
              a: "Yes. The neighbourhood was built from 1949 into the early 1950s. We check the electrical service, the plumbing stacks and the sound separation between units before drawing the project.",
            },
            {
              q: "Can a Bois-Franc condo be renovated?",
              a: "Yes, with extra preparation. The board controls access, the elevator, protection of common areas and the work hours. Touching a common portion requires written authorization first.",
            },
            {
              q: "What does it cost to renovate a duplex in Saint-Laurent?",
              a: "It depends on the rooms to redo in each unit. A full bathroom starts at $15,000, a full kitchen at $25,000 and a full basement at $40,000, before tax. We put the firm price in writing after the visit.",
            },
            {
              q: "Can I add a unit to a Saint-Laurent duplex?",
              a: "It depends on the zoning at your address. The number of units, the permitted use and some changes visible from the street are all governed. We verify that before quoting, never after demolition.",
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
          heading: "A plex or condo to renovate in Saint-Laurent?",
          intro:
            "Give us the address, the floor and the type of building. We come and look.",
          city: "Saint-Laurent",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
