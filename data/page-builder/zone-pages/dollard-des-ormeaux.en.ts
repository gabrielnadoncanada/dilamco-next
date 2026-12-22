import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneDollardDesOrmeauxPageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "General contractor & basements in Dollard-des-Ormeaux",
    description:
      "Basement remodels, home renovations, kitchens, bathrooms and additions in Dollard-des-Ormeaux. RBQ-licensed, based in Pierrefonds, ten minutes away.",
    path: "/zones/dollard-des-ormeaux",
    ogAlt: "Home renovation in Dollard-des-Ormeaux by Dilamco",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Service areas", url: SITE.url + "/zones" },
    {
      name: "Dollard-des-Ormeaux",
      url: SITE.url + "/zones/dollard-des-ormeaux",
    },
  ],
  service: {
    name: "General contractor in Dollard-des-Ormeaux",
    description:
      "Full home renovation in Dollard-des-Ormeaux: kitchens, bathrooms, basements, additions and conversions, by an RBQ-licensed West Island general contractor.",
    url: SITE.url + "/zones/dollard-des-ormeaux",
    serviceType: "Residential renovation",
    areaServed: [
      "Dollard-des-Ormeaux",
      "Westpark",
      "Sunnybrooke",
      "Saint-Jean sector",
      "Lake Road",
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
          heading: "Dollard-des-Ormeaux",
          description:
            "Kitchens, basements and additions for Dollard-des-Ormeaux homes, from a licensed general contractor based ten minutes away.",
          actions: [
            {
              label: "Free quote",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "See kitchens",
              href: "/services/renovation/cuisine",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-cuisine-hero-01.webp",
            alt: "Illustration: renovated kitchen in a home",
          },
          facts: [
            {
              label: "Our base",
              value: "Pierrefonds-Roxboro, ten minutes from DDO",
            },
            {
              label: "Where to apply for the permit",
              value: "City hall, 12001 boul. De Salaberry",
            },
            {
              label: "Type of homes",
              value: "Bungalows and split-levels built from 1960 to 1985",
            },
            {
              label: "First reply",
              value: "We answer within 24 to 48 business hours",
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
          heading: "Dollard-des-Ormeaux homes, in brief",
          rows: [
            {
              label: "What changed recently",
              value:
                "The new planning programme applies since 24 April 2025 and the new zoning since 16 May 2025.",
            },
            {
              label: "What is different here",
              value:
                "The neighbourhoods were built in waves, from Sunnybrooke to Westpark and the Saint-Jean sector.",
            },
            {
              label: "Common projects",
              value:
                "Opening the centre wall, redoing a bathroom, finishing a basement, adding on at the back.",
            },
          ],
          image: {
            src: "/images/generated/spaces/space-bath-hero-01.webp",
            alt: "Illustration: bathroom redone in a split-level",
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
          heading: "What an addition costs in Dollard-des-Ormeaux",
          intro:
            "Greater Montreal market prices for 2026, then DDO's own fee and steps.",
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
              title: "DDO permit",
              description: "$100 under $25,000 of work, then $11 per $1,000",
            },
            {
              title: "Planning committee",
              description: "every addition goes before it, then council approves",
            },
            {
              title: "Timeline",
              description: "30 days for the City once the file is complete",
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
            alt: "Illustration: addition plans spread on a job-site table",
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
          heading: "Our services in Dollard-des-Ormeaux",
          items: [
            {
              title: "Kitchen",
              href: "/services/renovation/cuisine",
              description:
                "We size the beam before opening the centre wall of a split-level",
              image: {
                src: "/images/realisations/cuisine-aire-ouverte-ilot-colonnes-01.webp",
                alt: "Open-concept kitchen with an island and tall storage units",
              },
              footerCtaLabel: "See kitchens",
            },
            {
              title: "Basement",
              href: "/services/renovation/sous-sol",
              description:
                "We redo the insulation and vapour barrier to today's code, not to 1975",
              image: {
                src: "/images/generated/spaces/space-sous-sol-hero-01.webp",
                alt: "Illustration: basement family room finished",
              },
              footerCtaLabel: "See basements",
            },
            {
              title: "Addition",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "We clear the rear addition or sunroom under the 2025 zoning by-law",
              image: {
                src: "/images/generated/renovation/renovation-extension-hero-01.webp",
                alt: "Illustration: rear addition on a house",
              },
              footerCtaLabel: "See additions",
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
          heading: "Also served near Dollard-des-Ormeaux",
          columns: "3",
          items: [
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
            },
            { title: "Kirkland", href: "/zones/kirkland" },
            { title: "Pointe-Claire", href: "/zones/pointe-claire" },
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
          heading: "Dollard-des-Ormeaux questions we get",
          items: [
            {
              q: "What does finishing a basement cost in Dollard-des-Ormeaux?",
              a: "One large open room starts around $25,000, and a full basement with a bedroom, a bathroom and storage runs $40,000 to $80,000. Drainage or foundation repairs are priced on top. We check for moisture before quoting the finish.",
            },
            {
              q: "Does the new 2025 zoning change my DDO project?",
              a: "It may. Setbacks, heights and where the building sits were revised when the by-law came into force on 16 May 2025. We read your zone sheet before anything gets drawn.",
            },
            {
              q: "What documents does the city ask for with a DDO permit?",
              a: "Sketches, plans or detailed drawings that clearly show the work. Filing is done online or at 12001 boulevard De Salaberry. We prepare the application and we answer the inspector.",
            },
            {
              q: "Can the wall between kitchen and living room come out in DDO?",
              a: "Often yes, but rarely without structural work. In Sunnybrooke split-levels that wall often carries the floor above. The beam and the posts are sized before you sign.",
            },
            {
              q: "What does a kitchen cost in Dollard-des-Ormeaux?",
              a: "Most often between $35,000 and $50,000, structure, electrical and plumbing included. Smaller mandates start near $25,000. The budget is fixed in the contract, after the visit.",
            },
            {
              q: "What does an addition permit cost in DDO?",
              a: "$100 up to $24,999 of work, then $11 per $1,000. In DDO, the look of every addition is reviewed by the planning committee, then approved by council. Once the file is complete, the City has 30 days to issue or refuse the permit.",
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
          heading: "A job site in Dollard-des-Ormeaux?",
          intro:
            "Ten minutes separate us from your street. We come and look, then we price it.",
          city: "Dollard-des-Ormeaux",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
