// Google Ads (Search) landing page, EN version of construction.ts. Same
// structure, same facts, same sources (see the FR file header).
import type { PageTemplateData } from "@/features/page-builder";
import type { LandingServiceVariants } from "./types";

export const serviceVariantsEn: LandingServiceVariants = {
  "salle-de-bain": {
    heading: "Bathroom renovation in the West Island",
    description:
      "Plumbing, ventilation, waterproofing, tile and vanity. A licensed general contractor handles it all, permit included.",
    pricePoint: "Full bathroom: $15,000 to $35,000",
    image: {
      src: "/images/realisations/salle-de-bain-douche-italienne-verre-01.webp",
      alt: "Curbless shower with a glass panel",
    },
  },
  cuisine: {
    heading: "Kitchen renovation in the West Island",
    description:
      "Demolition, plumbing, wiring, cabinets and countertops, coordinated by one licensed general contractor.",
    pricePoint: "Full kitchen: $25,000 to $50,000",
    image: {
      src: "/images/realisations/cuisine-blanche-ilot-quartz-01.webp",
      alt: "White kitchen with a quartz island",
    },
  },
  "sous-sol": {
    heading: "Basements, French drains and finishing in the West Island",
    description:
      "French drains, backwater valves, insulation and finishing. We deal with the water before closing the walls.",
    pricePoint: "Full basement: $40,000 to $80,000",
  },
  "apres-sinistre": {
    heading: "Rebuilding after water damage or a fire",
    description:
      "We document the damage for your insurer, apply for the permit and restore the house.",
    pricePoint: "Rebuilt basement: $35,000 to $85,000",
  },
  toiture: {
    heading: "Roof replacement in the West Island",
    description:
      "Shingles or flat roof, decking, ventilation and attic insulation, by a contractor licensed for roofing.",
  },
  "portes-et-fenetres": {
    heading: "Window and door replacement in the West Island",
    description:
      "Windows, patio door, entry door and basement window, measured, sealed and finished inside and out.",
  },
  agrandissement: {
    heading: "Home additions in the West Island",
    description:
      "Zoning, plans, city permit, foundation and structure, coordinated by a licensed general contractor.",
  },
  plancher: {
    heading: "Hardwood and ceramic floor installation",
    description:
      "We check the subfloor, correct the levels, then install and finish the transitions between rooms.",
    image: {
      src: "/images/realisations/plancher-bois-franc-neuf-01.webp",
      alt: "New hardwood floor",
    },
  },
  "renovation-complete": {
    heading: "Renovating several rooms with one contractor",
    description:
      "One contract, one schedule and one person in charge for the kitchen, bathrooms and basement.",
  },
  commercial: {
    heading: "Office and small store renovations",
    description:
      "Floors, ceilings, paint and washrooms, with an RBQ general contractor licence for every type of building.",
  },
};

export const pageEn: PageTemplateData = {
  template: "landing",
  metadata: {
    title: "General Contractor, West Island and Montreal",
    description:
      "Bathroom, kitchen, basement, roofing or home addition: a general contractor licensed by the RBQ since 2004 handles the permit and the job site.",
    path: "/landing/construction",
  },
  blocks: [
    {
      id: "hero",
      content: {
        type: "hero",
        variant: "lead-form",
        props: {
          eyebrow: "West Island · Montreal · Laval",
          heading: "General contractor in the West Island and Montreal",
          description:
            "One renovation contractor for your bathroom, kitchen, basement or home addition. We handle the permit, the trades and the job site.",
          points: [
            "RBQ licence active since 2004",
            "Free visit and written quote",
            "Call back within 24 to 48 business hours",
          ],
          callLabel: "Call",
          image: {
            src: "/images/realisations/cuisine-aire-ouverte-ilot-colonnes-01.webp",
            alt: "Open-concept kitchen with an island, after a full renovation",
          },
          form: {
            heading: "Request your free quote",
            intro:
              "Three fields, thirty seconds. We call you back to book the visit.",
            submitLabel: "Request my quote",
            note: "No commitment. Your number is only used to call you back about this project.",
          },
        },
      },
    },
    {
      id: "avis",
      content: {
        type: "grid",
        variant: "google-reviews",
        props: {
          heading: "What our clients say about us",
        },
      },
    },
    {
      id: "travaux",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "Turnkey renovation: the work we take on",
          columns: "2",
          items: [
            {
              title: "Bathrooms and kitchens",
              icon: "bath",
              bullets: [
                "Plumbing, ventilation and waterproofing redone",
                "Tile, cabinets and countertops installed",
                "Full bathroom: $15,000 to $35,000",
              ],
            },
            {
              title: "Basements and foundations",
              icon: "droplets",
              bullets: [
                "French drains and backwater valves",
                "Basement insulation and finishing",
                "Repairs after water damage",
              ],
            },
            {
              title: "Roofing, windows and doors",
              icon: "roof",
              bullets: [
                "Roof replacement and attic insulation",
                "Window and door replacement",
                "Hardwood or ceramic floors",
              ],
            },
            {
              title: "Additions and commercial",
              icon: "hardHat",
              bullets: [
                "Home additions with plans and city permit",
                "Full renovation of several rooms",
                "Offices, washrooms and small stores",
              ],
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
          heading: "What does the work cost?",
          tiles: [
            {
              title: "Full kitchen",
              price: "$25,000 to $50,000",
              includes: [
                "Cabinets, countertop and backsplash",
                "Plumbing and electrical redone",
              ],
            },
            {
              title: "Full basement",
              price: "$40,000 to $80,000",
              featured: true,
              includes: [
                "Insulation, drywall and flooring",
                "Lighting, outlets and finishing",
              ],
            },
            {
              title: "One-storey extension",
              price: "$125,000 to $200,000",
              includes: [
                "Foundation, framing and roof",
                "2026 Montreal market prices",
              ],
            },
          ],
          note: "Prices before tax. The firm price is written in your quote, after the free visit.",
          action: {
            label: "Get my price",
            href: "#soumission",
            variant: "primary",
          },
        },
      },
    },
    {
      id: "realisations",
      content: {
        type: "grid",
        variant: "bento",
        props: {
          heading: "Projects we have delivered",
          tiles: [
            {
              kind: "image",
              span: "wide",
              image: {
                src: "/images/realisations/cuisine-blanche-ilot-quartz-01.webp",
                alt: "White kitchen with a quartz island",
              },
            },
            {
              kind: "stat",
              value: "2004",
              label: "RBQ licence issued, still active",
            },
            {
              kind: "image",
              span: "tall",
              image: {
                src: "/images/realisations/salle-de-bain-douche-italienne-verre-01.webp",
                alt: "Curbless shower with a glass panel",
              },
            },
            {
              kind: "stat",
              value: "$40,000",
              label: "Bond deposited to protect our clients",
            },
            {
              kind: "image",
              image: {
                src: "/images/realisations/salle-de-bain-douche-coulissante-vaudreuil-dorion-01.webp",
                alt: "Renovated bathroom with a glass shower and a white vanity",
              },
            },
            {
              kind: "image",
              image: {
                src: "/images/realisations/plancher-bois-franc-neuf-01.webp",
                alt: "New hardwood floor",
              },
            },
          ],
        },
      },
    },
    {
      id: "etapes",
      content: {
        type: "process",
        variant: "horizontal-steps-cards",
        props: {
          heading: "What happens after you reach out",
          steps: [
            {
              number: "1",
              title: "We call you back",
              description:
                "Within 24 to 48 business hours, to understand the project.",
            },
            {
              number: "2",
              title: "Free visit",
              description:
                "We measure and check the plumbing, wiring and moisture.",
            },
            {
              number: "3",
              title: "Written quote",
              description:
                "Demolition, materials, labour and permit, each priced separately.",
            },
            {
              number: "4",
              title: "Contract and permit",
              description:
                "A written contract with the schedule, then we apply for the permit.",
            },
            {
              number: "5",
              title: "Construction",
              description:
                "One person coordinates every trade until the job is done.",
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
          heading: "Questions before you call us",
          items: [
            {
              q: "How much does a renovation with Dilamco cost?",
              a: "The price depends mostly on the plumbing we move and the finishes you choose. A full bathroom costs $15,000 to $35,000. After the visit, the written quote gives you the price of your project.",
            },
            {
              q: "What does your general contractor service include?",
              a: "The permit, demolition, plumbing, electrical, materials and finishing, in one contract. You deal with one person in charge and you get one invoice.",
            },
            {
              q: "Which areas do you work in?",
              a: "We are based in Pierrefonds-Roxboro. We work across the West Island, in Montreal, Laval, the South Shore and Vaudreuil-Soulanges.",
            },
            {
              q: "Who applies for the city permit?",
              a: "We do. We prepare the application with the plans, file it with your city or borough and meet the inspector on site.",
            },
            {
              q: "How can I check your licence before signing?",
              a: "Search for number 8306-0806-27 in the public registry of the Régie du bâtiment du Québec. It shows a general contractor licence issued in 2004 and still valid.",
            },
            {
              q: "Do you also renovate commercial spaces?",
              a: "Yes, offices and small stores: floors, ceilings, paint and washrooms. Choose “Commercial” in the form and describe the rooms to redo.",
            },
          ],
        },
      },
    },
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-split-actions",
        props: {
          heading: "Planning a renovation? Let's talk.",
          intro:
            "Call us Monday to Friday, 8 a.m. to 5 p.m., or leave your details in the form.",
          actions: [
            {
              label: "Call 514 820-0773",
              href: "tel:+15148200773",
              variant: "paper",
            },
            {
              label: "Fill out the form",
              href: "#soumission",
              variant: "ghost-light",
            },
          ],
        },
      },
    },
  ],
};
