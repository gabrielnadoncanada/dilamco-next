import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneLavalPageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Home Additions and Renovation in Laval",
    description:
      "Home additions in Laval: extension, garage, sunroom or extra storey, with the permit filed for you from Duvernay to Fabreville. Bathrooms and kitchens too.",
    path: "/zones/laval",
    ogAlt: "Residential renovation in Laval by Dilamco",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Service areas", url: SITE.url + "/zones" },
    { name: "Laval", url: SITE.url + "/zones/laval" },
  ],
  service: {
    name: "General contractor in Laval",
    description:
      "Home additions and turnkey residential renovation in Laval: scoping, City of Laval urban planning permits, trade coordination and execution by an RBQ-licensed general contractor.",
    url: SITE.url + "/zones/laval",
    serviceType: "Residential renovation",
    areaServed: [
      "Laval",
      "Chomedey",
      "Sainte-Dorothée",
      "Laval-Ouest",
      "Fabreville",
      "Vimont",
      "Sainte-Rose",
      "Laval-des-Rapides",
      "Duvernay",
    ],
  },
  blocks: [
    {
      id: "hero",
      content: {
        type: "hero",
        variant: "zone",
        props: {
          eyebrow: "Home additions and renovation in",
          heading: "Laval",
          description:
            "Home additions, bathrooms, basements and kitchens in Laval, from Duvernay to Fabreville, by a licensed general contractor.",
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
            src: "/images/generated/renovation/renovation-cuisine-hero-01.webp",
            alt: "Illustration: renovated kitchen in a bungalow",
          },
          facts: [
            {
              label: "Our base",
              value: "Pierrefonds-Roxboro, twenty-five minutes on Highway 13",
            },
            {
              label: "Where to apply for the permit",
              value: "Urban planning service, 1333 Chomedey Boulevard",
            },
            {
              label: "Type of homes",
              value: "1960s bungalows, on concrete block foundations",
            },
            {
              label: "First reply",
              value: "Our first reply comes within 24 to 48 business hours",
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
          heading: "What we know about Laval homes",
          rows: [
            {
              label: "Age of the neighbourhoods",
              value:
                "Chomedey and Laval-des-Rapides date mostly from 1960-1970, Duvernay and Vimont from 1980-1990.",
            },
            {
              label: "Local risk",
              value:
                "The river flooded streets in Laval-Ouest, Fabreville and Sainte-Dorothée in 2017.",
            },
            {
              label: "Common projects",
              value:
                "Adding an extension or a storey, finishing a basement, opening a closed kitchen.",
            },
          ],
          image: {
            src: "/images/generated/spaces/space-sous-sol-salle-jeux-01.webp",
            alt: "Illustration: basement finished as a games room in a home",
          },
        },
      },
    },
    {
      id: "agrandissement",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Adding on to a house in Laval",
          intro:
            "Greater Montreal market prices for 2026, and what the City of Laval permit form asks for.",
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
              title: "Work covered",
              description: "ground extension, attached garage, veranda, sunroom or storey",
            },
            {
              title: "Design review",
              description: "some projects also go through a PIIA review, we check",
            },
            {
              title: "Filing",
              description: "we file it complete, with your power of attorney",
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
            alt: "Illustration: planning an extension on a lot",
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
          heading: "Bathroom renovation in Laval",
          intro:
            "Our published prices, before tax, and the City's permit rule.",
          items: [
            {
              title: "Powder room",
              description: "from $10,000, toilet and sink, no shower",
            },
            {
              title: "Full bathroom",
              description: "$15,000 to $35,000, plumbing, membrane, tile and vanity included",
            },
            {
              title: "Curbless shower",
              description: "close to $35,000, with a lowered floor and custom glass",
            },
            {
              title: "Permit in Laval",
              description: "none to redo an existing bathroom, one to add a new one",
            },
          ],
          actions: [
            {
              label: "Estimate my bathroom",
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
            alt: "Curbless shower with a glass panel, a Dilamco project on the South Shore",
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
          heading: "Our services in Laval",
          items: [
            {
              title: "Home addition",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "We add an extension or a storey to a Chomedey or Duvernay bungalow",
              image: {
                src: "/images/generated/renovation/renovation-extension-hero-01.webp",
                alt: "Illustration: addition to a bungalow",
              },
              footerCtaLabel: "See home additions",
            },
            {
              title: "Basement finishing",
              href: "/services/renovation/sous-sol",
              description:
                "We build a family room and a bedroom under a Vimont bungalow",
              image: {
                src: "/images/generated/spaces/space-sous-sol-bar-01.webp",
                alt: "Illustration: basement with a bar area in a home",
              },
              footerCtaLabel: "See the service",
            },
            {
              title: "Kitchen renovation",
              href: "/services/renovation/cuisine",
              description:
                "We take down the wall of a closed kitchen in a 1960s bungalow",
              image: {
                src: "/images/generated/spaces/space-cuisine-project-02.webp",
                alt: "Illustration: kitchen opened to the dining room of a bungalow",
              },
              footerCtaLabel: "See kitchens",
            },
            {
              title: "Post-damage rebuild",
              href: "/services/renovation/apres-sinistre",
              description:
                "We restore Laval-Ouest basements after a flood from the river",
              image: {
                src: "/images/generated/services/service-renovation-project-02.webp",
                alt: "Illustration: interior redone after a flood",
              },
              footerCtaLabel: "See the service",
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
          heading: "Also served near Laval",
          columns: "2",
          items: [
            {
              title: "L'Île-Bizard–Sainte-Geneviève",
              href: "/zones/ile-bizard-sainte-genevieve",
            },
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
            },
            {
              title: "Saint-Laurent",
              href: "/zones/saint-laurent",
            },
            {
              title: "Dollard-des-Ormeaux",
              href: "/zones/dollard-des-ormeaux",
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
          heading: "Laval questions we get",
          items: [
            {
              q: "Which permit do I need to add on to a house in Laval?",
              a: "The City's “Construction amélioration” form, which covers extensions, attached garages, sunrooms and added storeys. Laval turns down incomplete applications, so we put the file together and submit it with your power of attorney.",
            },
            {
              q: "How much does a home addition cost in Laval?",
              a: "In Greater Montreal in 2026, a one-storey extension runs $125,000 to $200,000. The Laval permit fees are included in our quote.",
            },
            {
              q: "What does a bathroom renovation cost in Laval?",
              a: "A full bathroom costs $15,000 to $35,000 before tax, depending on the tile and on any plumbing we move. We visit the room, then give you the price in writing.",
            },
            {
              q: "Which permit does a Laval renovation need?",
              a: "The City splits interior and exterior renovation into two permits. We pick the right one, file the application online and follow the case until the permit arrives by email.",
            },
            {
              q: "My Laval-Ouest home sits in a flood zone, is that a dead end?",
              a: "Not necessarily. These zones are set by flood elevations written into the zoning by-law, from a study approved in 2014. We check the elevation for your address before drawing.",
            },
            {
              q: "What can be done with a flooded Fabreville basement?",
              a: "We step in once the place is dry: targeted demolition, decontamination, then rebuilding. The drain, the pump and the backflow valve get redone, and the lower walls take materials that survive a repeat.",
            },
            {
              q: "Should I worry about vermiculite in a Duvernay bungalow?",
              a: "It is worth testing. Attics in houses built between 1980 and 1990 sometimes contain it. A sample goes to the lab before we open the ceiling, and the result changes the method, not the project.",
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
          heading: "An addition or a renovation in Laval?",
          intro:
            "Tell us the sector and the work you want done. We book the visit.",
          city: "Laval",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
