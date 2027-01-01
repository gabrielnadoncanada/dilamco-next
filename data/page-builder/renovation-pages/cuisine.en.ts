import type { PageTemplateData } from "@/features/page-builder";
import { zoneLinksBlock } from "./zone-links";
import { SITE } from "@/seo/schema/site";

export const renovationCuisinePageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Custom turnkey kitchen renovation in Montreal",
    description:
      "Custom turnkey kitchens in Montreal and the West Island. Compare two actual quotes of $29,250 and $49,225 before tax and request an estimate for your kitchen.",
    path: "/services/renovation/cuisine",
    ogAlt: "Full kitchen renovation by a general contractor",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Services", url: SITE.url + "/services" },
    { name: "Renovation", url: SITE.url + "/services/renovation" },
    {
      name: "Kitchen renovation",
      url: SITE.url + "/services/renovation/cuisine",
    },
  ],
  service: {
    name: "Kitchen renovation",
    description:
      "Full kitchen renovation by a general contractor: permit, demolition, plumbing, electrical, ventilation, flooring, custom cabinets, countertops and finishing.",
    url: SITE.url + "/services/renovation/cuisine",
    serviceType: "Kitchen renovation",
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
          heading: "Turnkey kitchen renovation, from permit to finishing",
          description:
            "The same crew handles the demolition, the plumbing, the electrical, the cabinets and the countertop.",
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
          badges: ["Permit filed", "Trades coordinated", "Firm price"],
          image: {
            src: "/images/generated/renovation/renovation-cuisine-hero-01.webp",
            alt: "Illustration: kitchen renovated by a general contractor",
          },
          imageSide: "left",
          caption: "Kitchens delivered across Greater Montreal",
        },
      },
    },
    {
      id: "included",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "What a kitchen renovation includes",
          columns: "2",
          items: [
            {
              title: "Demolition and protection",
              icon: "hammer",
              bullets: [
                "We remove the cabinets, the countertop and the finishes",
                "We protect the floors and the hallways every day",
                "We supply the bin and haul the debris away",
              ],
            },
            {
              title: "Plumbing and electrical",
              icon: "wrench",
              bullets: [
                "We connect the sink, the dishwasher and the fridge",
                "We add the island circuits and the counter outlets",
                "We vent the range hood outdoors, then it gets inspected",
              ],
            },
            {
              title: "Cabinets and countertop",
              icon: "package2",
              bullets: [
                "The cabinets come from our partner factory",
                "The countertop is measured in your home, cut, then set",
                "We adjust the doors and the drawers at handover",
              ],
            },
            {
              title: "Floor, backsplash and paint",
              icon: "layers",
              bullets: [
                "We correct the floor before laying the new surface",
                "We set the backsplash, tape the joints and paint",
                "We install the mouldings, the lighting and the handles",
              ],
            },
          ],
        },
      },
    },
    {
      id: "cle-en-main",
      content: {
        type: "split",
        variant: "fact-sheet",
        props: {
          heading: "A turnkey kitchen: who does what",
          rows: [
            {
              label: "You",
              value: "You choose the cabinets, the countertop, the tile and the appliances",
            },
            {
              label: "Us",
              value: "Drawings, permit, demolition, plumbing, electrical, cabinets and finishing",
            },
            {
              label: "The contract",
              value: "One contract and one invoice for the whole kitchen",
            },
            {
              label: "Not included",
              value: "The appliances, which you buy and we connect",
            },
          ],
        },
      },
    },
    // Section « Custom-made kitchens in Montreal » (2027-01-01) : l'ancienne fiche
    // projet custom-kitchen-montreal redirige ici et Google l'affichait sur
    // « custom made kitchen ». Les armoires viennent de l'usine partenaire : ne pas
    // écrire que Dilamco les fabrique.
    {
      id: "custom",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Custom-made kitchens in Montreal",
          intro:
            "We measure your room and draw the plan. Our partner factory makes the tailor-made cabinets, then our crews install them.",
          items: [
            {
              title: "Price",
              description:
                "$25,000 to $50,000 before tax for a full custom kitchen, appliances not included",
            },
            {
              title: "Lead time",
              description:
                "9 to 15 weeks between the signed plans and the installation of your custom cabinets",
            },
            {
              title: "Countertop",
              description:
                "measured in your home once the cabinets are in place, then cut to fit",
            },
            {
              title: "Where we work",
              description:
                "Ahuntsic, Villeray, Rosemont, Outremont, Saint-Laurent and elsewhere in Montreal",
            },
          ],
          actions: [
            {
              label: "Price my custom kitchen",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Renovating in Montreal",
              href: "/zones/montreal",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/realisations/cuisine-shaker-en-u-dosseret-metro-01.webp",
            alt: "Custom white U-shaped kitchen with a subway tile backsplash, renovated by Dilamco in Montreal",
          },
        },
      },
    },
    {
      id: "process",
      content: {
        type: "process",
        variant: "horizontal-steps-cards",
        props: {
          heading: "How a kitchen renovation unfolds",
          steps: [
            {
              number: "1",
              title: "Visit and quote",
              description:
                "We measure the room and check the electrical panel and the drain.",
            },
            {
              number: "2",
              title: "Demolition",
              description:
                "We shut off the water and the power, then we clear the room.",
            },
            {
              number: "3",
              title: "Plumbing and electrical",
              description:
                "We redo drains and circuits while your cabinets are in production.",
            },
            {
              number: "4",
              title: "Cabinets and countertop",
              description:
                "We install the cabinets, then measure and cut the countertop.",
            },
            {
              number: "5",
              title: "Finishing",
              description:
                "We hook up the appliances, then we walk the room with you.",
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
          heading: "What a kitchen renovation costs",
          tiles: [
            {
              title: "Refresh",
              price: "from $20,000",
              hint: "we keep your current cabinets",
              includes: [
                "Countertop and backsplash replaced",
                "New paint and new handles",
                "Appliances reconnected",
              ],
            },
            {
              title: "Full kitchen",
              price: "$25,000 to $50,000",
              featured: true,
              includes: [
                "Demolition and debris removal",
                "Plumbing and electrical redone",
                "Cabinets and countertop installed",
                "Backsplash, paint and mouldings",
              ],
            },
            {
              title: "Kitchen and open plan",
              price: "above $50,000",
              hint: "with a wall opening or new flooring",
              includes: [
                "Beam sized by an engineer",
                "Flooring tied into the adjoining rooms",
                "Lighting and ventilation reworked",
              ],
            },
          ],
          note: "The exact price is written in the quote, after the visit to your home.",
          action: {
            label: "Estimate my budget, item by item",
            href: "/blogue/cout-renovation-cuisine",
            variant: "ghost",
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
          view: "comparison",
          heading: "Compare two kitchen quotes"
        }
      }
    },
    {
      id: "galerie",
      content: {
        type: "grid",
        variant: "bento",
        props: {
          heading: "Kitchens we have delivered",
          tiles: [
            {
              kind: "image",
              span: "wide",
              image: {
                src: "/images/realisations/cuisine-aire-ouverte-ilot-colonnes-01.webp",
                alt: "Kitchen open to the living room with island and tall columns",
              },
            },
            {
              kind: "stat",
              value: "9 to 15 wks",
              label: "Cabinet production at our partner factory",
            },
            {
              kind: "image",
              href: "/chantiers/cuisine-ilot-quartz-rive-sud",
              image: {
                src: "/images/realisations/cuisine-blanche-ilot-quartz-01.webp",
                alt: "White kitchen with a quartz island",
              },
            },
            {
              kind: "text",
              title: "See more kitchens",
              description:
                "Islands, full-height storage and countertops already delivered.",
              href: "/projets",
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
          heading: "Questions about kitchen renovation",
          items: [
            {
              q: "Why can two kitchen renovations differ by nearly $20,000?",
              a: "In two Dilamco quotes on the North Shore, flooring accounted for $7,800 of the $19,975 difference. Touch-ups cost $800 in one quote and new hardwood cost $8,600 in the other. Both quotes excluded tax and appliances.",
            },
            {
              q: "How long will I be without a kitchen?",
              a: "A few weeks without a sink or appliances. We set up a temporary corner and have the cabinets delivered as soon as the plumbing is done.",
            },
            {
              q: "Can the wall between the kitchen and the living room come out?",
              a: "Often yes. If the wall carries a load, an engineer sizes the beam and its supports, and that drawing goes with the permit application.",
            },
            {
              q: "Do I need a permit to renovate a kitchen?",
              a: "Yes if a load-bearing wall changes, if plumbing moves or if the range hood goes through an exterior wall. Replacing fixtures in the same spot usually does not.",
            },
            {
              q: "Where do the cabinets and the countertop come from?",
              a: "The custom cabinets come from our partner factory and our own crews install them. The countertop is measured once the cabinets are in place.",
            },
            {
              q: "What if I want to move the island?",
              a: "The drain, the water lines and the wiring have to follow. We open the floor or run the services from the basement, and that work is priced before demolition.",
            },
          ],
        },
      },
    },
    zoneLinksBlock("en", "Kitchen renovation in your city"),
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "Get your kitchen priced",
          intro:
            "We come to your home, take the measurements and hand you a detailed quote, at no charge.",
          service: "cuisine",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
