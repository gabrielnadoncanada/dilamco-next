// "eau-hiver" section and frozen pipe / sewer backup FAQ (added 2026-12-16): sources in apres-sinistre.ts.
import type { PageTemplateData } from "@/features/page-builder";
import { zoneLinksBlock } from "./zone-links";
import { SITE } from "@/seo/schema/site";

export const renovationApresSinistrePageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Disaster rebuild in Pierrefonds and the West Island",
    description:
      "Rebuilding after water damage, fire, smoke or mould: scope documented for your insurer, permits and construction. RBQ-licensed contractor.",
    path: "/services/renovation/apres-sinistre",
    ogAlt: "Disaster rebuild by a general contractor",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Services", url: SITE.url + "/services" },
    { name: "Renovation", url: SITE.url + "/services/renovation" },
    {
      name: "Disaster rebuild",
      url: SITE.url + "/services/renovation/apres-sinistre",
    },
  ],
  service: {
    name: "Disaster rebuild",
    description:
      "Rebuilding after water damage, fire, smoke or mould by a general contractor: damage assessment, detailed scope and quote for the insurance claim, permits, trade coordination and full restoration.",
    url: SITE.url + "/services/renovation/apres-sinistre",
    serviceType: "Disaster rebuild",
    areaServed: [
      "Pierrefonds-Roxboro",
      "West Island",
      "Montreal",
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
          eyebrow: "Disaster rebuild",
          heading: "Rebuilding after water damage or a fire",
          description:
            "We come in once the place is dry and rebuild, from demolition to paint.",
          actions: [
            {
              label: "Request an assessment",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "See the basement",
              href: "/services/renovation/sous-sol",
              variant: "ghost",
            },
          ],
          badges: ["Insurance file"],
          image: {
            src: "/images/generated/services/service-renovation-project-02.webp",
            alt: "Room rebuilt after water damage",
          },
          imageSide: "left",
          caption: "Pierrefonds-Roxboro and the West Island",
        },
      },
    },
    {
      id: "sinistres",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "What we rebuild after a loss",
          columns: "2",
          items: [
            {
              title: "Water damage",
              icon: "droplets",
              bullets: [
                "We open the walls to see how far the water went",
                "We replace the drywall, the insulation and the subfloor",
                "We check the joists before anything closes",
              ],
            },
            {
              title: "Fire and smoke",
              icon: "hardHat",
              bullets: [
                "We demolish the affected sections completely",
                "We rebuild the structure, the walls and the roof to drawings",
                "We rebuild the room, from the framing to the paint",
              ],
            },
            {
              title: "Mould",
              icon: "shieldCheck",
              bullets: [
                "We rebuild after the specialized decontamination",
                "We correct the cause: ventilation, sealing or drain",
                "We choose materials that handle humidity",
              ],
            },
            {
              title: "Flooded basement",
              icon: "layers",
              bullets: [
                "We cut the finishes and insulation back to sound height",
                "We re-examine the drain, the pump and the cracks",
                "We apply for the permit if the basement is refinished",
              ],
            },
          ],
        },
      },
    },
    {
      id: "eau-hiver",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "Burst frozen pipe or sewer backup",
          intro:
            "The two water damages that come back every winter and every spring, and what we do afterwards.",
          columns: "2",
          items: [
            {
              title: "Frozen pipe that bursts",
              icon: "snowflake",
              bullets: [
                "Shut off the main water valve, then call a plumber",
                "Freezing mostly hits pipes in an exterior wall or an unheated room",
                "Once the wall is dry, we replace the insulation, vapour barrier and drywall",
                "When you are away for a while, CAA-Québec advises keeping at least 10°C",
              ],
            },
            {
              title: "Sewer backup",
              icon: "droplets",
              bullets: [
                "A specialized firm cleans and decontaminates before we arrive",
                "Covered only if your policy has the ground water and sewer endorsement",
                "We remove the damaged finishes, then rebuild walls, floors and doors",
                "In Montreal, a backwater valve is mandatory and must stay accessible",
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
          heading: "How a rebuild unfolds",
          steps: [
            {
              number: "1",
              title: "Site visit",
              description:
                "We survey every affected room and note what can be saved.",
            },
            {
              number: "2",
              title: "Description and price",
              description:
                "We describe the damage room by room, with photos and a price.",
            },
            {
              number: "3",
              title: "Contract and permit",
              description:
                "We sign, then file an application if the structure is affected.",
            },
            {
              number: "4",
              title: "Demolition",
              description:
                "We remove the damaged materials and log any hidden damage.",
            },
            {
              number: "5",
              title: "Rebuild",
              description:
                "We redo the plumbing, the wiring, the drywall and the floors.",
            },
          ],
        },
      },
    },
    {
      id: "assurance",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "What we provide for your claim",
          intro:
            "We replace neither your insurer nor the claims adjuster.",
          items: [
            {
              title: "The list of damage, room by room",
              description: "instead of one lump sum for the whole house.",
            },
            {
              title: "A price for each kind of work",
              description:
                "your insurer can compare each line against its own schedule.",
            },
            {
              title: "Photos of every room",
              description: "the state before work, the openings made, the hidden damage.",
            },
            {
              title: "Upgrades kept apart",
              description: "anything unrelated to the loss sits on its own lines.",
            },
          ],
          actions: [
            {
              label: "Turnkey renovation",
              href: "/services/renovation",
              variant: "ghost",
            },
            {
              label: "Request an assessment",
              href: "/contact",
              variant: "primary",
            },
          ],
          image: {
            src: "/images/generated/services/service-renovation-project-03.webp",
            alt: "Damage assessment before a room is rebuilt",
          },
        },
      },
    },
    {
      id: "prix",
      content: {
        type: "grid",
        variant: "price-tiles",
        props: {
          heading: "What rebuilding a flooded basement costs",
          tiles: [
            {
              title: "Basement rebuilt",
              price: "$35,000 to $85,000",
              hint: "for 350 to 1,100 sq. ft., depending on the finishes",
              featured: true,
              includes: [
                "New insulation, vapour barrier and drywall",
                "New flooring installed",
                "Doors, trim and paint",
              ],
            },
            {
              title: "Electric furnace",
              price: "$12,000 to $21,000",
              hint: "added if the water reached the unit",
              includes: [
                "Old furnace removed",
                "New unit connected and started",
              ],
            },
            {
              title: "Large full basement",
              price: "$100,000 and up",
              hint: "with a bathroom and rebuilt stairs",
              includes: [
                "Full bathroom",
                "Stairs rebuilt",
                "Whole area finished",
              ],
            },
          ],
          note: "Prices before taxes, taken from our 2026 quotes in the West Island. The exact price is written after the site visit.",
          action: {
            label: "Request an assessment",
            href: "/contact",
            variant: "primary",
          },
        },
      },
    },
    {
      id: "infiltration",
      content: {
        type: "grid",
        variant: "link-cards-compact",
        props: {
          heading: "Is your roof still leaking?",
          columns: "2",
          items: [
            {
              title: "Roof repairs with RCVN",
              href: "https://rcvn.ca/en/services/roof-repair",
              description: "Contact the other company directly. Your details are never forwarded automatically."
            },
            {
              title: "Leaking roof: what to do first",
              href: "https://rcvn.ca/en/guides/leaking-roof",
              description: "RCVN's guide, winter included."
            },
            {
              title: "Ice at the roof edge",
              href: "https://rcvn.ca/en/guides/ice-dams",
              description: "How water gets under the shingles."
            },
            {
              title: "Rebuilding a flooded basement",
              href: "/blogue/sous-sol-apres-degat-eau"
            }
          ]
        }
      }
    },
    {
      id: "faq",
      content: {
        type: "faq",
        variant: "accordion",
        props: {
          heading: "Questions about rebuilding after a loss",
          items: [
            {
              q: "How much does rebuilding a basement after water damage cost?",
              a: "Our 2026 quotes in the West Island ranged from $35,000 to $85,000 before taxes for 350 to 1,100 sq. ft., depending on finishes. If the water reached an electric furnace, add $12,000 to $21,000. A large basement with a bathroom and a rebuilt staircase goes past $100,000.",
            },
            {
              q: "Do you handle pumping and drying?",
              a: "No. Emergency work, pumping and decontamination go to specialized firms, often sent by the insurer. We take over once the place is dry.",
            },
            {
              q: "Do you work with my insurer?",
              a: "We hand over the list of damage, the detailed price and the photos your claim needs, and we answer the adjuster. You remain the insured and the contact.",
            },
            {
              q: "Can I choose my own contractor after a loss?",
              a: "As a rule yes, even when the insurer suggests firms from its network. Check your policy. We provide what is needed so our price can be compared.",
            },
            {
              q: "What if you uncover more damage?",
              a: "That is common behind a flooded wall. We photograph it, price it in writing and let you add to your claim before we carry on.",
            },
            {
              q: "A frozen pipe burst in my home. What should I do?",
              a: "Shut off the main water valve and cut the power if water is getting near outlets. Call a plumber, then your insurer. According to CAA-Québec, most policies cover damage caused by freezing, but not the plumber's bill. Once the space is dry, we open the wet walls and rebuild.",
            },
            {
              q: "Does my insurance cover a sewer backup?",
              a: "Only if your policy includes the endorsement for ground water and sewer damage, according to CAA-Québec. Check with your insurer before the work starts. After a specialized firm has cleaned up, we rebuild the basement and give you a line-by-line price.",
            },
            {
              q: "Is a permit required to rebuild?",
              a: "Often. As soon as the rebuild touches the structure, moves plumbing or refinishes a basement as living space, the city requires one. We file the application.",
            },
          ],
        },
      },
    },
    zoneLinksBlock("en", "Disaster rebuilds in your city"),
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "Have the damage assessed at your home",
          intro:
            "We document the damage, build the quote, then rebuild under a single contract.",
          service: "apres-sinistre",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
