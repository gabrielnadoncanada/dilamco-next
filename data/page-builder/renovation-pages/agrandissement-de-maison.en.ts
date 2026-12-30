// Sources des prix du marché affichés : voir agrandissement-de-maison.ts (lues le 2026-12-17).

import type { PageTemplateData } from "@/features/page-builder";
import { zoneLinksBlock } from "./zone-links";
import { SITE } from "@/seo/schema/site";

export const agrandissementMaisonPageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Home additions and house extensions, Montreal & West Island",
    description:
      "Home addition in Montreal's West Island: $125,000 to $200,000 for a one-storey extension in 2026. We handle the drawings and the permit.",
    path: "/services/renovation/agrandissement-de-maison",
    ogAlt: "Home addition by a general contractor",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Services", url: SITE.url + "/services" },
    { name: "Renovation", url: SITE.url + "/services/renovation" },
    {
      name: "Home addition",
      url: SITE.url + "/services/renovation/agrandissement-de-maison",
    },
  ],
  service: {
    name: "Home addition",
    description:
      "Residential addition by a general contractor: zoning verification, building permit, engineered drawings, foundation, structure, envelope, service connections and interior finishing.",
    url: SITE.url + "/services/renovation/agrandissement-de-maison",
    serviceType: "Residential addition",
    areaServed: [
      "Montreal",
      "West Island",
      "Laval",
      "South Shore",
      "Vaudreuil-Soulanges",
    ],
  },
  blocks: [
    {
      id: "hero",
      frame: { divider: "bottom" },
      content: {
        type: "hero",
        variant: "split-image",
        props: {
          heading: "Home addition, from the zoning to the finishing",
          description:
            "Extension or extra storey: zoning, drawings, foundation and the tie-in to your house, with one contractor.",
          actions: [
            {
              label: "Free estimate",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Turnkey renovation",
              href: "/services/renovation",
              variant: "ghost",
            },
          ],
          badges: ["Building permit", "Engineered drawings"],
          image: {
            src: "/images/generated/renovation/renovation-extension-hero-01.webp",
            alt: "Residential addition under construction",
          },
          imageSide: "left",
          caption: "Additions in the West Island and Laval",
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
          heading: "Plan your home addition"
        }
      }
    },
    {
      id: "included",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "What an addition includes",
          columns: "2",
          items: [
            {
              title: "Checks and permit",
              icon: "fileCheck",
              bullets: [
                "We read the required setbacks and the allowed height",
                "The engineer's sealed drawings go with the application",
              ],
            },
            {
              title: "Digging and foundation",
              icon: "hardHat",
              bullets: [
                "We pour the footings below the frost line",
                "We lay the drain and damp-proof the foundation",
              ],
            },
            {
              title: "Framing, walls and roof",
              icon: "building2",
              bullets: [
                "We raise the framing to the engineer's drawings",
                "Roof, windows and siding matched to your house",
              ],
            },
            {
              title: "Connections and finishing",
              icon: "wrench",
              bullets: [
                "We extend the heating, the ventilation and the circuits",
                "We hang the drywall, paint and level the floors",
              ],
            },
          ],
        },
      },
    },
    {
      id: "process",
      content: {
        type: "process",
        variant: "horizontal-steps-cards",
        props: {
          heading: "The stages of an addition",
          steps: [
            {
              number: "1",
              title: "Checking the lot",
              description:
                "We read the zoning and your location certificate.",
            },
            {
              number: "2",
              title: "Drawings and engineer",
              description:
                "An engineer calculates the loads and seals the construction drawings.",
            },
            {
              number: "3",
              title: "Permit and contract",
              description:
                "We file with the city and sign the schedule with you.",
            },
            {
              number: "4",
              title: "Foundation and structure",
              description:
                "We dig, pour the foundation, raise the framing and the roof.",
            },
            {
              number: "5",
              title: "Connections and finishing",
              description:
                "We extend the services, have it inspected, then finish the walls.",
            },
          ],
        },
      },
    },
    {
      id: "prix",
      content: {
        type: "grid",
        variant: "price-tiles",
        props: {
          heading: "What a home addition costs",
          tiles: [
            {
              title: "One-storey extension",
              price: "$125,000 to $200,000",
              hint: "from 12 x 12 to 12 x 25 ft, on a foundation",
              includes: [
                "Foundation and semi-finished basement",
                "Framing, roof and siding",
              ],
            },
            {
              title: "Two-storey extension",
              price: "$150,000 to $260,000",
              featured: true,
              hint: "same footprint, on two levels",
              includes: [
                "Foundation sized for two levels",
                "Staircase and upper floor",
              ],
            },
            {
              title: "Adding a storey",
              price: "$175 to $400 per sq. ft.",
              hint: "if the foundation can carry it",
              includes: [
                "Foundation checked by the engineer",
                "Old roof removed, new roof built",
              ],
            },
          ],
          note: "We follow Greater Montreal market prices for 2026, before the permit. The firm price is written into your quote.",
        },
      },
    },
    {
      id: "pieux",
      content: {
        type: "grid",
        variant: "price-tiles",
        props: {
          heading: "Extension on piles and four-season rooms: price per sq. ft.",
          tiles: [
            {
              title: "Extension on piles",
              price: "$225 to $335 per sq. ft.",
              hint: "$45,000 to $67,000 for 200 sq. ft.",
              includes: [
                "Costs less than a concrete foundation",
                "No basement under the room",
              ],
            },
            {
              title: "Four-season sunroom on piles",
              price: "$225 to $350 per sq. ft.",
              hint: "$45,000 to $70,000 for 200 sq. ft.",
              includes: [
                "A room you can use all year",
                "Permit required, as for any extension",
              ],
            },
            {
              title: "Extension on a foundation",
              price: "$250 to $450 per sq. ft.",
              hint: "$50,000 to $90,000 for 200 sq. ft.",
              includes: [
                "Basement under the new room",
                "The type our own ranges cover",
              ],
            },
          ],
          note: "Centris prices for all of Quebec, before tax. They leave out the drawings, the permit and the tie-in to the house. Our ranges above are for a foundation.",
          action: {
            label: "See every price per sq. ft.",
            href: "/blogue/permis-agrandissement-maison",
            variant: "ghost",
          },
        },
      },
    },
    {
      id: "types",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "The kinds of addition that are possible",
          intro:
            "Zoning and the size of the lot decide what is possible.",
          items: [
            {
              title: "Extension at the back",
              description: "the most common one, if the yard allows it.",
            },
            {
              title: "Extension on the side",
              description: "depending on the distance to your neighbour.",
            },
            {
              title: "Adding a storey",
              description: "possible if the foundation can carry the added weight.",
            },
            {
              title: "Primary suite or garage",
              description: "a room attached to the house and heated with it.",
            },
          ],
          actions: [
            {
              label: "Permit cost by city",
              href: "/blogue/permis-agrandissement-maison",
              variant: "ghost",
            },
            {
              label: "Discuss your project",
              href: "/contact",
              variant: "primary",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-approach-01.webp",
            alt: "Addition under construction tied into an existing house",
          },
        },
      },
    },
    {
      id: "faq",
      content: {
        type: "faq",
        variant: "accordion",
        props: {
          heading: "Questions about home additions",
          items: [
            {
              q: "Does my lot allow an addition?",
              a: "Zoning sets the setbacks, how much of the lot you may cover and the permitted height. We read it against your location certificate.",
            },
            {
              q: "Do I need a permit to add on?",
              a: "Always. A building permit is required, filed with the structural drawings, the sections and the elevations.",
            },
            {
              q: "How much does a home addition cost?",
              a: "In Greater Montreal in 2026, a one-storey extension from 12 x 12 to 12 x 25 ft costs $125,000 to $200,000, and adding a storey costs $175 to $400 per sq. ft. The permit is extra: $8 to $14.75 per $1,000 of work.",
            },
            {
              q: "Do I need an engineer?",
              a: "In nearly every case. Footings, framing and any replacement beam call for a sealed load calculation.",
            },
            {
              q: "How long does an addition take?",
              a: "Count in months. The city reviews the permit in about 30 days, and in at least 4 months in Beaconsfield when the addition shows from the street. The drawings often take as long as the foundation.",
            },
            {
              q: "Add on or build new?",
              a: "We do not build new houses: our RBQ licence covers renovation and additions to an existing home.",
            },
          ],
        },
      },
    },
    zoneLinksBlock("en", "Home additions in your city"),
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "Have your addition project checked",
          intro:
            "We start by reading the zoning and the foundation to see what is allowed at your address.",
          service: "agrandissement",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
