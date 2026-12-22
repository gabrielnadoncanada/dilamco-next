import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneAhuntsicCartiervillePageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Home Additions in Ahuntsic-Cartierville",
    description:
      "Adding on to a house or duplex in Ahuntsic-Cartierville: borough rules, permit cost, trees, timelines and prices. RBQ-licensed general contractor.",
    path: "/zones/ahuntsic-cartierville",
    ogAlt: "Home addition in Ahuntsic-Cartierville with Dilamco",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Service areas", url: SITE.url + "/zones" },
    {
      name: "Ahuntsic-Cartierville",
      url: SITE.url + "/zones/ahuntsic-cartierville",
    },
  ],
  service: {
    name: "Home additions in Ahuntsic-Cartierville",
    description:
      "Extensions, added storeys and renovation of semi-detached houses, duplexes and bungalows in Ahuntsic-Cartierville, including the borough permit file.",
    url: SITE.url + "/zones/ahuntsic-cartierville",
    serviceType: "Home addition",
    areaServed: [
      "Ahuntsic-Cartierville",
      "Ahuntsic",
      "Cartierville",
      "Nouveau-Bordeaux",
      "Sault-au-Récollet",
      "Domaine Saint-Sulpice",
      "Youville",
    ],
  },
  blocks: [
    {
      id: "hero",
      content: {
        type: "hero",
        variant: "zone",
        props: {
          eyebrow: "Home additions in",
          heading: "Ahuntsic-Cartierville",
          description:
            "An extension behind a semi, a storey on top of a bungalow: we sort out the borough permit, then we build.",
          actions: [
            {
              label: "Request a quote",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "See home additions",
              href: "/services/renovation/agrandissement-de-maison",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-hero-01.webp",
            alt: "Illustration of a living room extended toward the yard and open to the kitchen",
          },
          facts: [
            {
              label: "Our base",
              value: "Pierrefonds-Roxboro, in the west of the island",
            },
            {
              label: "Permit counter",
              value: "Rue Chabanel Ouest, 6th floor, closed on Wednesdays",
            },
            {
              label: "Permit cost",
              value: "$9.80 per $1,000 of work",
            },
            {
              label: "First reply",
              value: "We write back within 24 to 48 business hours",
            },
          ],
        },
      },
    },
    {
      id: "secteurs",
      content: {
        type: "split",
        variant: "fact-sheet",
        props: {
          heading: "What your neighbourhood changes for the project",
          rows: [
            {
              label: "Ahuntsic Ouest",
              value:
                "A 1950s brick semi shares a wall with the house next door, so the extension goes toward the yard.",
            },
            {
              label: "Domaine Saint-Sulpice",
              value:
                "The area was built from 1962 on along very shaded streets. We place the extension around the trees.",
            },
            {
              label: "Cartierville",
              value:
                "Many flat-roof duplexes. Adding a storey depends on the foundation and the height allowed.",
            },
            {
              label: "Sault-au-Récollet",
              value:
                "The old village is a heritage site. An extension there is also judged on how it looks.",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-approach-01.webp",
            alt: "Illustration of plans and a scale model of a glazed extension",
          },
        },
      },
    },
    {
      id: "permis",
      content: {
        type: "split",
        variant: "steps-2x2-cta",
        props: {
          heading: "The addition permit, step by step",
          description:
            "In Ahuntsic-Cartierville, an information session comes before any application. Here is the order to follow before digging.",
          steps: [
            {
              label: "1. Information session",
              description:
                "It is mandatory, at the counter without an appointment or by phone. It confirms the rules for your address.",
            },
            {
              label: "2. Lot check",
              description:
                "How much of the lot you can build on, the trees, and low spots where heavy rain collects.",
            },
            {
              label: "3. Plans and calculations",
              description:
                "Certificate of location, elevations, a plan of each floor and structural plans by an engineer.",
            },
            {
              label: "4. Filing and construction",
              description:
                "The permit is valid for 18 months, and work has to start within the first 12.",
            },
          ],
          actions: [
            {
              label: "Compare cities",
              href: "/blogue/permis-agrandissement-maison",
              variant: "ghost",
            },
          ],
        },
      },
    },
    {
      id: "services",
      content: {
        type: "grid",
        variant: "image-cards-slider",
        props: {
          heading: "Services offered in Ahuntsic-Cartierville",
          items: [
            {
              title: "Extension or added storey",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "A large kitchen on the yard side, or bedrooms on top of a bungalow",
              image: {
                src: "/images/generated/services/service-renovation-project-03.webp",
                alt: "Illustration of a large oak kitchen with an island",
              },
              footerCtaLabel: "See prices",
            },
            {
              title: "Drain and foundation",
              href: "/services/renovation/drain-francais-fondation",
              description:
                "Best redone while the excavator is there to dig for the extension",
              image: {
                src: "/images/generated/renovation/renovation-drain-fondation-hero-01.webp",
                alt: "Illustration of an exposed foundation with a mini excavator",
              },
              footerCtaLabel: "See drain work",
            },
            {
              title: "Basement",
              href: "/services/renovation/sous-sol",
              description:
                "One more room without touching the lot, if the ceiling height allows it",
              image: {
                src: "/images/generated/spaces/space-sous-sol-hero-01.webp",
                alt: "Illustration of a basement finished as a family room",
              },
              footerCtaLabel: "See basements",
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
          heading: "Adding on in Ahuntsic-Cartierville, your questions",
          items: [
            {
              q: "How much does a home addition cost in Ahuntsic-Cartierville?",
              a: "Plan on $125,000 to $200,000 for a one-storey extension, at 2026 Montréal market prices. For $150,000 of work, the permit comes to $1,470 at the 2026 rate.",
            },
            {
              q: "Will my project go before a committee?",
              a: "Only in certain zones or for a heritage building. The design review, called a PIIA, takes 2 to 4 months once the file is complete. It costs $617 for an addition of 10 to 250 m².",
            },
            {
              q: "Can I cut a tree to make room for the extension?",
              a: "Yes, if it stands in the construction area or within 3 metres of it. Cutting is then added to the permit application, for $136. Each tree cut has to be replaced within 12 months.",
            },
            {
              q: "Do I need an architect to extend a semi or a duplex?",
              a: "Not always. The law exempts a building that keeps to two storeys and a basement, with under 300 m² of floor area after the work. Structural plans by an engineer are still required.",
            },
            {
              q: "What if my lot sits in a low spot?",
              a: "The City then asks for a photo showing how high the water could rise. We check its map of low spots before drawing a door or window close to the ground.",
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
          heading: "Also served around Ahuntsic-Cartierville",
          columns: "3",
          items: [
            {
              title: "Montréal",
              href: "/zones/montreal",
            },
            {
              title: "Saint-Laurent",
              href: "/zones/saint-laurent",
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
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "One more room in Ahuntsic-Cartierville?",
          intro:
            "Tell us the street, the type of house and the room you are missing. We look at what the lot allows.",
          city: "Ahuntsic-Cartierville",
          submitLabel: "Talk about my project",
        },
      },
    },
  ],
};
