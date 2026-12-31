import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";
import { caseLinks } from "@/data/page-builder/case-pages";

// Sources : voir montreal.ts.

export const zoneMontrealPageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "General Contractor in Montreal — Plex Renovation",
    description:
      "RBQ-licensed general contractor in Montreal: duplex and triplex renovation, custom kitchens in the Plateau and Mount Royal, permits, one person in charge.",
    path: "/zones/montreal",
    ogAlt: "Renovation of a Montreal plex by Dilamco",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Service areas", url: SITE.url + "/zones" },
    { name: "Montreal", url: SITE.url + "/zones/montreal" },
  ],
  service: {
    name: "General contractor in Montreal",
    description:
      "Residential renovation in Montreal: duplexes and triplexes, kitchens and bathrooms in units, doors and windows in heritage sectors, borough permits and trade coordination.",
    url: SITE.url + "/zones/montreal",
    serviceType: "Residential renovation",
    areaServed: [
      "Montreal",
      "Le Plateau-Mont-Royal",
      "Rosemont–La Petite-Patrie",
      "Villeray–Saint-Michel–Parc-Extension",
      "Ahuntsic-Cartierville",
      "Côte-des-Neiges–Notre-Dame-de-Grâce",
      "Verdun",
      "Le Sud-Ouest",
      "Outremont",
      "Mount Royal",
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
          heading: "Montreal",
          description:
            "Duplex, triplex and apartment renovation in Montreal, by a licensed general contractor based in the Pierrefonds-Roxboro borough.",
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
            src: "/images/generated/renovation/renovation-cuisine-hero-01.webp",
            alt: "Illustration: kitchen redone in a plex unit",
          },
          facts: [
            {
              label: "Our base",
              value: "Pierrefonds-Roxboro, a borough of Montreal",
            },
            {
              label: "Where to get the permit",
              value: "At your borough's permit counter",
            },
            {
              label: "Type of homes",
              value: "Duplexes and triplexes with outdoor staircases",
            },
            {
              label: "First reply",
              value: "We call you back within 24 to 48 business hours",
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
          heading: "Renovating a Montreal plex, in short",
          rows: [
            {
              label: "How the building is laid out",
              value:
                "Narrow, deep units stacked on two or three floors and built wall to wall with the neighbour.",
            },
            {
              label: "What changes from borough to borough",
              value:
                "Each borough sets its own rules: the same window replacement needs a permit in Outremont and often none in Rosemont.",
            },
            {
              label: "In a heritage sector",
              value:
                "Replaced doors and windows must keep the shape and look of the originals.",
            },
            {
              label: "On the street",
              value:
                "A dumpster placed in front of your home needs a public right-of-way permit.",
            },
          ],
          image: {
            src: "/images/generated/spaces/space-bath-project-03.webp",
            alt: "Illustration: bathroom redone on the upper floor of a triplex",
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
          heading: "Custom kitchens in Plateau-Mont-Royal and Town of Mount Royal",
          intro:
            "We redo the whole kitchen, with custom cabinets from our partner factory. Prices before tax, without appliances.",
          items: [
            {
              title: "Full kitchen",
              description:
                "$25,000 to $50,000, demolition, plumbing, electrical, cabinets and countertop included",
            },
            {
              title: "Closed kitchen opened up",
              description:
                "above $50,000, with a beam sized by an engineer",
            },
            {
              title: "Cabinets kept",
              description:
                "from $20,000, with a new countertop, backsplash and handles",
            },
            {
              title: "Permit",
              description:
                "required in the Plateau and in Mount Royal as soon as the structure changes",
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
            alt: "White U-shaped kitchen redone by Dilamco in Montreal, with under-cabinet lighting",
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
          heading: "Our services in Montreal",
          items: [
            {
              title: "Kitchen",
              href: "/services/renovation/cuisine",
              description:
                "We open up the closed kitchen of a plex unit without touching the neighbour's",
              image: {
                src: "/images/generated/spaces/space-cuisine-project-01.webp",
                alt: "Illustration: open kitchen in a duplex",
              },
              footerCtaLabel: "See the kitchen",
            },
            {
              title: "Bathroom",
              href: "/services/renovation/salle-de-bain",
              description:
                "We coordinate the plumber and electrician for an upstairs unit's bathroom",
              image: {
                src: "/images/generated/spaces/space-bath-project-02.webp",
                alt: "Illustration: bathroom redone in a triplex",
              },
              footerCtaLabel: "See the bathroom",
            },
            {
              title: "Doors and windows",
              href: "/services/renovation/portes-et-fenetres",
              description:
                "We check your borough's rules before ordering a single window",
              image: {
                src: "/images/generated/renovation/renovation-portes-fenetres-hero-01.webp",
                alt: "Illustration: windows replaced on the front of a plex",
              },
              footerCtaLabel: "See doors and windows",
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
          heading: "Projects we delivered in Montreal",
          columns: "2",
          items: [...caseLinks("montreal", "en"), ...caseLinks("saint-laurent", "en")],
        },
      },
    },
    {
      id: "voisins",
      content: {
        type: "grid",
        variant: "link-cards-compact",
        props: {
          heading: "Also served around Montreal",
          columns: "3",
          items: [
            {
              title: "Ahuntsic-Cartierville",
              href: "/zones/ahuntsic-cartierville",
            },
            {
              title: "Saint-Laurent",
              href: "/zones/saint-laurent",
            },
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
            },
            {
              title: "Laval",
              href: "/zones/laval",
            },
            {
              title: "South Shore",
              href: "/zones/rive-sud",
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
          heading: "Frequently asked questions in Montreal",
          items: [
            {
              q: "Where do you apply for a renovation permit in Montreal?",
              a: "At the permit counter of the borough where the building stands. The rules differ between the Plateau, Rosemont and Verdun. We prepare the file for your borough and follow it through.",
            },
            {
              q: "Do I need a permit to replace my windows?",
              a: "It depends on the borough. Some require one even for same-size windows, others do not. In a heritage sector, the original shape and look are required and a PIIA review can add time.",
            },
            {
              q: "Do you do custom kitchens in the Plateau and Mount Royal?",
              a: "Yes. The custom cabinets come from our partner factory and our crews install them. If the structure changes, the permit comes from the borough for the Plateau, and from the Town of Mount Royal's planning department for a home in the Town.",
            },
            {
              q: "Can you renovate one unit while the others are occupied?",
              a: "Yes. We plan water and power shutoffs with the other units, and we protect the staircase and shared areas during the work.",
            },
            {
              q: "How long does a permit for an outdoor staircase take?",
              a: "The City lists about 2 to 4 weeks for a like-for-like replacement and 8 to 10 weeks with changes. Repairing a single step needs no permit.",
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
          heading: "A plex unit to renovate in Montreal?",
          intro:
            "Give us the address, the borough and the floor. We'll come and see.",
          city: "Montreal",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
