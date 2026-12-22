import type { PageTemplateData } from "@/features/page-builder";
import { zoneLinksBlock } from "./zone-links";
import { SITE } from "@/seo/schema/site";

// RBQ licence 8306-0806-27: subclass 7 "Insulation, waterproofing, roofing
// and exterior cladding" (RBQ register, see public/llms.txt).
// No prices published: no roofing quote supplied by Sean.
export const renovationToiturePageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Roof replacement in the West Island",
    description:
      "Shingle and flat roof replacement, attic insulation, soffits and gutters by an RBQ-licensed general contractor serving the West Island of Montreal.",
    path: "/services/renovation/toiture",
    ogAlt: "West Island house with a new asphalt shingle roof",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Services", url: SITE.url + "/services" },
    { name: "Renovation", url: SITE.url + "/services/renovation" },
    {
      name: "Roofing",
      url: SITE.url + "/services/renovation/toiture",
    },
  ],
  service: {
    name: "Roof replacement",
    description:
      "Asphalt shingle and flat membrane roof replacement, roof deck repair, attic insulation and ventilation, soffits, fascia, gutters and flashing, by a general contractor holding RBQ subclass 7 (roofing).",
    url: SITE.url + "/services/renovation/toiture",
    serviceType: "Roof replacement",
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
          heading: "Roof and attic renovation for West Island homes",
          description:
            "We repair the deck, rebuild the waterproofing and fix attic ventilation in the same job.",
          actions: [
            {
              label: "Request a quote",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Turnkey renovation",
              href: "/services/renovation",
              variant: "ghost",
            },
          ],
          badges: ["RBQ roofing licence"],
          image: {
            src: "/images/generated/renovation/renovation-toiture-hero-01.webp",
            alt: "Split-level house with a new grey shingle roof",
          },
          imageSide: "left",
          caption: "Pierrefonds, Kirkland, Beaconsfield and nearby",
        },
      },
    },
    {
      id: "travaux",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "The roofing work we do",
          columns: "2",
          items: [
            {
              title: "Shingle roof",
              icon: "roof",
              bullets: [
                "We strip the old shingles down to the deck",
                "We replace soft or rotten plywood",
                "We install eave membrane, underlayment and new shingles",
              ],
            },
            {
              title: "Flat roof",
              icon: "layers",
              bullets: [
                "We redo flat roofs in elastomeric membrane",
                "We correct slopes and roof drains",
                "We use a white membrane where the city requires it",
              ],
            },
            {
              title: "Attic",
              icon: "snowflake",
              bullets: [
                "We add blown-in insulation",
                "We clear the soffits and add vents",
                "We seal air leaks in the ceiling",
              ],
            },
            {
              title: "Soffits, gutters and flashing",
              icon: "brickWall",
              bullets: [
                "We replace soffits, fascia and gutters",
                "We redo flashing around chimneys and walls",
                "We repair damaged siding near the roofline",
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
          heading: "How we replace your roof",
          steps: [
            {
              number: "1",
              title: "Inspection",
              description:
                "We go up on the roof and into the attic to see its real condition.",
            },
            {
              number: "2",
              title: "Written price",
              description:
                "The price also states what we do if the deck is damaged.",
            },
            {
              number: "3",
              title: "Tear-off and deck",
              description:
                "We remove the old roofing and replace damaged wood.",
            },
            {
              number: "4",
              title: "Waterproofing and install",
              description:
                "Membrane, underlayment and flashing, then shingles or flat roof membrane.",
            },
            {
              number: "5",
              title: "Final check",
              description:
                "We check vents and flashing, then clean up the yard.",
            },
          ],
        },
      },
    },
    {
      id: "signes",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Repair or replace the whole roof",
          intro:
            "A leak does not always mean a new roof. These signs help us decide.",
          items: [
            {
              title: "Curled shingles or granules in the gutters",
              description: "the roofing is reaching the end of its life.",
            },
            {
              title: "Ceiling stains or blackened wood in the attic",
              description: "water or condensation is already getting in.",
            },
            {
              title: "Thick ice along the roof edge",
              description: "heat is escaping through the attic, insulation needs work.",
            },
            {
              title: "One damaged area after a storm",
              description: "a repair may be enough, with photos for the insurer.",
            },
          ],
          actions: [
            {
              label: "See disaster recovery",
              href: "/services/renovation/apres-sinistre",
              variant: "ghost",
            },
            {
              label: "Request a quote",
              href: "/contact",
              variant: "primary",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-toiture-approach-01.webp",
            alt: "Roof being replaced with membrane along the eaves",
          },
        },
      },
    },
    {
      id: "guides-rcvn",
      content: {
        type: "grid",
        variant: "link-cards-compact",
        props: {
          heading: "Roofing guides from RCVN",
          intro: "RCVN is a separate company, a roofer on the North Shore and South Shore.",
          columns: "2",
          items: [
            {
              title: "Ice dams: causes and solutions",
              href: "https://rcvn.ca/en/guides/ice-dams",
              description: "What to do when the ice is already there.",
            },
            {
              title: "Roof and attic ventilation",
              href: "https://rcvn.ca/en/guides/roof-ventilation",
              description: "The Code ratio, air intake and exhaust.",
            },
            {
              title: "How long a shingle roof lasts",
              href: "https://rcvn.ca/en/guides/asphalt-shingle-roof-lifespan",
              description: "Three-tab or architectural, and the signs of wear.",
            },
            {
              title: "Shingle roof prices in Quebec",
              href: "https://rcvn.ca/en/guides/roof-replacement-cost",
              description: "Roof area calculator and published prices.",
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
          heading: "Roof replacement questions",
          items: [
            {
              q: "How much does a roof replacement cost?",
              a: "The price depends on the area, the pitch, how many layers come off and the condition of the deck. A flat membrane roof usually costs more per square foot than shingles. We give a written price after the inspection.",
            },
            {
              q: "How long does an asphalt shingle roof last?",
              a: "About 15 to 25 years, depending on the shingle, the pitch and ventilation. A poorly vented attic heats the shingles from below and shortens their life.",
            },
            {
              q: "Do I need a permit to replace my roof?",
              a: "It depends on the city and the work. Changing the material, the pitch or the roof structure almost always requires one. We check your city's rules before we start.",
            },
            {
              q: "Why does ice build up along my roof edge?",
              a: "Heat from the house melts the snow on the roof, then the water refreezes at the colder edge. We add insulation, vent the attic and seal air leaks in the ceiling.",
            },
            {
              q: "Will my insurance pay for a damaged roof?",
              a: "It generally covers sudden damage, such as shingles torn off by wind, but not wear. We document the damage with photos for your claim.",
            },
          ],
        },
      },
    },
    zoneLinksBlock("en", "Roof replacement in your city"),
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "A roof to replace or a leak to fix?",
          intro:
            "We inspect the roof and the attic, then you get a written price.",
          service: "toiture",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
