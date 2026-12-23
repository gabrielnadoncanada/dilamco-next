import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zonePierrefondsRoxboroPageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Bathroom, kitchen & basement renovation, Pierrefonds-Roxboro",
    description:
      "RBQ-licensed general contractor based on rue Larocque in Pierrefonds-Roxboro: bathrooms, kitchens, basements, additions and post-disaster rebuilds.",
    path: "/zones/pierrefonds-roxboro",
    ogAlt: "Home renovation in Pierrefonds-Roxboro by Dilamco",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Service areas", url: SITE.url + "/zones" },
    {
      name: "Pierrefonds-Roxboro",
      url: SITE.url + "/zones/pierrefonds-roxboro",
    },
  ],
  service: {
    name: "General contractor in Pierrefonds-Roxboro",
    description:
      "Home renovation, basement finishing, additions and post-disaster reconstruction in Pierrefonds-Roxboro, by an RBQ-licensed general contractor based in the borough.",
    url: SITE.url + "/zones/pierrefonds-roxboro",
    serviceType: "Residential renovation",
    areaServed: [
      "Pierrefonds-Roxboro",
      "Pierrefonds",
      "Roxboro",
      "Cap-Saint-Jacques",
      "Bois-de-Liesse",
      "Cloverdale",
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
          heading: "Pierrefonds-Roxboro",
          description:
            "RBQ-licensed general contractor since 2004, based on rue Larocque in Pierrefonds: renovations, basements and rebuilding after water damage across the West Island.",
          actions: [
            {
              label: "Free quote",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "See basements",
              href: "/services/renovation/sous-sol",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/services/service-renovation-hero-01.webp",
            alt: "Illustration: home renovation by a general contractor",
          },
          facts: [
            {
              label: "Our base",
              value: "18625 rue Larocque, Pierrefonds-Roxboro",
            },
            {
              label: "RBQ licence",
              value: "8306-0806-27, general contractor classes 1.2 and 1.3",
            },
            {
              label: "Where to apply for the permit",
              value: "Permit counter, 13665 boul. de Pierrefonds",
            },
            {
              label: "Type of homes",
              value: "Bungalows and cottages built between 1950 and 1980",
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
          heading: "What to know before renovating here",
          rows: [
            {
              label: "Local risk",
              value:
                "The Rivière des Prairies overflowed in 2017 and in 2019, and riverside basements paid for it.",
            },
            {
              label: "What is different here",
              value:
                "Many split-levels sit on a concrete slab that was never insulated.",
            },
            {
              label: "What the borough checks",
              value:
                "For an addition, it confirms the setbacks and where the building sits on the lot.",
            },
            {
              label: "Common projects",
              value:
                "Redoing a basement, rebuilding after water damage, opening a bungalow's centre wall.",
            },
          ],
          image: {
            src: "/images/generated/spaces/space-sous-sol-hero-01.webp",
            alt: "Illustration: finished basement in a bungalow",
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
          heading: "Bathroom renovation in Pierrefonds-Roxboro",
          intro:
            "Our published prices, before tax, and the borough's rule on permits.",
          items: [
            {
              title: "Powder room",
              description: "from $10,000, toilet and sink redone",
            },
            {
              title: "Full bathroom",
              description: "$15,000 to $35,000, depending on plumbing and tile",
            },
            {
              title: "Curbless shower",
              description: "close to $35,000, floor lowered between the joists",
            },
            {
              title: "Permit",
              description: "none to replace in place, one if the room changes size",
            },
            {
              title: "In the basement",
              description: "a backwater valve is required on every plumbing fixture",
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
            src: "/images/realisations/salle-de-bain-douche-italienne-verre-01.webp",
            alt: "Walk-in shower with a glass panel, a Dilamco project",
          },
        },
      },
    },
    {
      id: "cuisine",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Kitchen renovation in Pierrefonds-Roxboro",
          intro:
            "Our published kitchen prices, before tax and without appliances.",
          items: [
            {
              title: "Refresh",
              description: "from $20,000, new countertop and backsplash, cabinets kept",
            },
            {
              title: "Full kitchen",
              description: "$25,000 to $50,000, plumbing, electrical and cabinets included",
            },
            {
              title: "Kitchen open to the living room",
              description: "above $50,000, with a beam sized by an engineer",
            },
            {
              title: "Kitchen permit",
              description: "none to change the counter, sink or cabinets, one if a wall comes out",
            },
          ],
          actions: [
            {
              label: "Estimate my kitchen",
              href: "/blogue/cout-renovation-cuisine",
              variant: "primary",
            },
            {
              label: "See kitchens",
              href: "/services/renovation/cuisine",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/realisations/cuisine-shaker-en-u-dosseret-metro-01.webp",
            alt: "White U-shaped kitchen with a subway tile backsplash, a Dilamco project in Montreal",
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
          heading: "Our services in Pierrefonds-Roxboro",
          items: [
            {
              title: "Bathroom",
              href: "/services/renovation/salle-de-bain",
              description:
                "We redo the bungalow's bathroom, or add one in the basement",
              image: {
                src: "/images/realisations/salle-de-bain-douche-pierre-claire-01.webp",
                alt: "Light stone shower with a glass panel",
              },
              footerCtaLabel: "See bathrooms",
            },
            {
              title: "Basement",
              href: "/services/renovation/sous-sol",
              description:
                "We check the backflow valve and the pump before insulating, because the sector is riverside",
              image: {
                src: "/images/generated/spaces/space-sous-sol-salle-jeux-01.webp",
                alt: "Illustration: basement finished as a games room",
              },
              footerCtaLabel: "See basements",
            },
            {
              title: "After a disaster",
              href: "/services/renovation/apres-sinistre",
              description:
                "We rebuild after a sewer backup or a spring flood, with a file for your insurer",
              image: {
                src: "/images/generated/services/service-renovation-project-02.webp",
                alt: "Illustration: rebuilding work after water damage",
              },
              footerCtaLabel: "See the service",
            },
            {
              title: "Flooded basement",
              href: "/blogue/sous-sol-inonde-pierrefonds",
              description:
                "Floodplain, backwater valve, permits: what to know before rebuilding near the river",
              image: {
                src: "/images/generated/spaces/space-sous-sol-hero-01.webp",
                alt: "Illustration: basement rebuilt after water damage",
              },
              footerCtaLabel: "Read the guide",
            },
            {
              title: "Kitchen",
              href: "/services/renovation/cuisine",
              description:
                "We size the beam before opening a bungalow's centre wall",
              image: {
                src: "/images/realisations/cuisine-aire-ouverte-ilot-colonnes-01.webp",
                alt: "Open kitchen with a quartz island and sink",
              },
              footerCtaLabel: "See kitchens",
            },
            {
              title: "Roofing",
              href: "/services/renovation/toiture",
              description:
                "We redo roofs on bungalows and cottages, from the attic to the gutters",
              image: {
                src: "/images/generated/renovation/renovation-toiture-hero-01.webp",
                alt: "Illustration: bungalow with a new shingle roof",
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
          heading: "Also served near Pierrefonds-Roxboro",
          columns: "2",
          items: [
            {
              title: "Dollard-des-Ormeaux",
              href: "/zones/dollard-des-ormeaux",
            },
            {
              title: "Île-Bizard–Sainte-Geneviève",
              href: "/zones/ile-bizard-sainte-genevieve",
            },
            { title: "Kirkland", href: "/zones/kirkland" },
            { title: "Laval", href: "/zones/laval" },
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
          heading: "Pierrefonds-Roxboro questions we get",
          items: [
            {
              q: "What does a bathroom remodel cost in Pierrefonds-Roxboro?",
              a: "With a shower, a tub and a vanity, a full bathroom remodel runs $15,000 to $35,000 before taxes. A simple powder room starts at about $10,000, and a curbless walk-in shower comes close to $35,000. Moving the plumbing raises the total.",
            },
            {
              q: "What does a kitchen renovation cost in Pierrefonds-Roxboro?",
              a: "A kitchen redone from top to bottom costs $25,000 to $50,000 before tax, appliances excluded. Two of our quotes, on the North Shore, came to $29,250 and $49,225. New flooring made the biggest difference.",
            },
            {
              q: "Can a Pierrefonds bungalow kitchen be opened to the living room?",
              a: "Often yes. If the centre wall carries a load, an engineer sizes the beam and its supports, and that drawing goes in with the permit application. Plan for more than $50,000 before tax in that case.",
            },
            {
              q: "Where do I get a renovation permit in Pierrefonds-Roxboro?",
              a: "At the borough permit counter, 13665 boulevard de Pierrefonds. Drawings go in by email and the signature is booked by appointment. We assemble the file and we follow its progress.",
            },
            {
              q: "My Roxboro basement flooded. What do you check first?",
              a: "The drain, the backflow valve, the pump and the slab, before any insulation goes back. After the 2017 and 2019 floods we use materials that can take water coming up.",
            },
            {
              q: "What does rebuilding a flooded basement cost in Pierrefonds?",
              a: "After the June 2026 flood, our quotes ran from $35,000 to $85,000 before taxes for 350 to 1,100 sq. ft. A furnace to replace or an added bathroom can push the total past $100,000.",
            },
            {
              q: "How long does a basement job take in the borough?",
              a: "A few weeks for a simple room, longer if the drainage has to be corrected before the walls close. The start date and the end date are written into the contract.",
            },
            {
              q: "What does finishing a bungalow basement cost here?",
              a: "A mandate starts around $25,000, and adding a powder room raises the total. What we find under the slab decides the rest. The site visit and the estimate are free.",
            },
            {
              q: "Does an addition go before a committee in Pierrefonds-Roxboro?",
              a: "Yes. The borough has the look of every addition reviewed: the study costs $180, then the planning advisory committee gives its opinion, and sometimes the borough council. The permit follows, with additional documents. We meet the planning division before having plans drawn.",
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
          heading: "A project in Pierrefonds-Roxboro?",
          intro:
            "Our office is ten minutes from your door and the visit costs nothing.",
          city: "Pierrefonds-Roxboro",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
