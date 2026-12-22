import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneKirklandPageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Kirkland renovation and home addition contractor",
    description:
      "Planning a home addition in Kirkland? See what to gather before you have plans. Dilamco also handles kitchen, bathroom and basement renovations.",
    path: "/zones/kirkland",
    ogAlt: "Home renovation in Kirkland by Dilamco",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Service areas", url: SITE.url + "/zones" },
    { name: "Kirkland", url: SITE.url + "/zones/kirkland" },
  ],
  service: {
    name: "General contractor in Kirkland",
    description:
      "Home renovation, additions, kitchens, bathrooms and basements in Kirkland, by an RBQ-licensed general contractor based in the West Island.",
    url: SITE.url + "/zones/kirkland",
    serviceType: "Residential renovation",
    areaServed: [
      "Kirkland",
      "Timberlea",
      "Boul. Hymus",
      "Boul. Saint-Charles",
      "Boul. Brunswick",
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
          heading: "Kirkland",
          description:
            "Renovation and additions for Kirkland homes, from a licensed general contractor based fifteen minutes away.",
          actions: [
            {
              label: "Free quote",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "See additions",
              href: "/services/renovation/agrandissement-de-maison",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-hero-01.webp",
            alt: "Illustration: addition to a single-family house",
          },
          facts: [
            {
              label: "Our base",
              value: "Pierrefonds-Roxboro, fifteen minutes from Kirkland",
            },
            {
              label: "Where to apply for the permit",
              value: "Urban planning department, 17200 boul. Hymus",
            },
            {
              label: "Type of homes",
              value: "Detached single-family houses built from 1965 to 1985",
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
          heading: "What we know about Kirkland homes",
          rows: [
            {
              label: "Lot sizes",
              value:
                "Lots are wide here, which often leaves room for a single-storey side addition.",
            },
            {
              label: "What is different here",
              value:
                "Digging a new foundation needs an excavation certificate on top of the building permit.",
            },
            {
              label: "Common projects",
              value:
                "Side additions, a second storey, a sunroom, and opening up the kitchen.",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-approach-01.webp",
            alt: "Illustration: planning an addition on a lot",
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
          heading: "What an addition costs in Kirkland",
          intro:
            "Greater Montreal market prices for 2026, plus what the City of Kirkland charges for the permit.",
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
              title: "Kirkland permit",
              description: "$8 per $1,000 of work, $50 minimum",
            },
            {
              title: "Design review",
              description: "$400 if the front changes or the house grows a lot",
            },
            {
              title: "Example",
              description: "on $150,000 of work, the permit comes to $1,200",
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
      id: "preparation",
      content: {
        type: "cta",
        variant: "interactive-split",
        props: {
          view: "checklist",
          heading: "Plan your home addition in Kirkland",
          city: "Kirkland"
        }
      }
    },
    {
      id: "services",
      content: {
        type: "grid",
        variant: "image-cards-slider",
        props: {
          heading: "Our services in Kirkland",
          items: [
            {
              title: "Addition",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "We add a side extension when the setbacks allow it",
              image: {
                src: "/images/generated/services/service-renovation-project-02.webp",
                alt: "Illustration: addition under construction",
              },
              footerCtaLabel: "See additions",
            },
            {
              title: "Major renovation",
              href: "/services/renovation",
              description:
                "We redo the roof, the windows, the electrical panel and the bathrooms",
              image: {
                src: "/images/generated/services/service-renovation-project-03.webp",
                alt: "Illustration: full renovation of a house",
              },
              footerCtaLabel: "See the service",
            },
            {
              title: "Bathroom",
              href: "/services/renovation/salle-de-bain",
              description:
                "We redo the original bathroom and add a glass shower upstairs",
              image: {
                src: "/images/realisations/salle-de-bain-marbre-meuble-lavabo-flottant-01.webp",
                alt: "Marble bathroom with a floating vanity",
              },
              footerCtaLabel: "See bathrooms",
            },
            {
              title: "Kitchen",
              href: "/services/renovation/cuisine",
              description:
                "We open the kitchen onto the living room in 1970s houses",
              image: {
                src: "/images/realisations/cuisine-armoires-vitrees-dosseret-01.webp",
                alt: "White kitchen with glass-front uppers and a tile backsplash",
              },
              footerCtaLabel: "See kitchens",
            },
            {
              title: "Roofing",
              href: "/services/renovation/toiture",
              description:
                "We redo the roof and attic insulation on Kirkland's 1970s homes",
              image: {
                src: "/images/generated/renovation/renovation-toiture-hero-01.webp",
                alt: "Illustration: new shingle roof on a house",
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
          heading: "Also served near Kirkland",
          columns: "2",
          items: [
            { title: "Beaconsfield", href: "/zones/beaconsfield" },
            { title: "Pointe-Claire", href: "/zones/pointe-claire" },
            {
              title: "Dollard-des-Ormeaux",
              href: "/zones/dollard-des-ormeaux",
            },
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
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
          heading: "Kirkland questions we get",
          items: [
            {
              q: "Who can review a home addition in Kirkland before I have plans?",
              a: "Dilamco can review a proposed extension, second storey or garage before you have drawings. Share the approximate size, a sketch, photos and your certificate of location if available. The City of Kirkland decides whether to issue the permit.",
            },
            {
              q: "Where do you apply for a renovation permit in Kirkland?",
              a: "At the urban planning department, 17200 boulevard Hymus, or online through the town portal. We prepare the file, we submit it and we answer the inspector.",
            },
            {
              q: "Does a Kirkland addition need an excavation certificate?",
              a: "Yes, as soon as the addition sits on a new foundation. The town treats excavation as a separate application. Both authorizations are scheduled from the start.",
            },
            {
              q: "Does my Kirkland lot really allow an addition?",
              a: "Often, yes, because lots here are wide. Setbacks and lot coverage are what decide it. We check that before you pay for any drawings.",
            },
            {
              q: "What does renovating a whole Kirkland house cost?",
              a: "Redoing the roof, the windows, the electrical panel and the bathrooms in one sequence runs into tens of thousands of dollars. Our smallest mandates start near $25,000.",
            },
            {
              q: "What does a bathroom cost in Kirkland?",
              a: "A powder room starts at $10,000 and a full bathroom runs $15,000 to $35,000 before tax. The gap comes mostly from moving the plumbing and from the tile you pick. Kirkland asks for a permit or certificate for most interior renovations: we file it on the City's portal.",
            },
            {
              q: "What does an addition permit cost in Kirkland?",
              a: "$8 per $1,000 of work for a single-family house, at least $50. If the addition changes the front facade or makes the house 25% larger than the average of homes within 100 m, the planning committee must review its look: a $400 study fee, and an opinion given only after 60 days.",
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
          heading: "A project in Kirkland? Let's talk.",
          intro:
            "We check what the town allows at your address first, then we talk price.",
          city: "Kirkland",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
