import type { PageTemplateData } from "@/features/page-builder";
import { zoneLinksBlock } from "./zone-links";
import { SITE } from "@/seo/schema/site";

// Created 2026-12-13 (Google Ads volumes for Montreal, DataForSEO): french
// drain 480, foundation repair 110 per month. General contractor positioning:
// excavation goes to a licensed subcontractor, Dilamco coordinates and signs
// the contract (waterproofing = RBQ subclass 7). No prices published.
export const renovationDrainFondationPageEn: PageTemplateData = {
  template: "services",
  metadata: {
    title: "French drain and foundation repair, West Island",
    description:
      "French drain replacement, foundation membrane, crack injection and backwater valves, coordinated by an RBQ-licensed general contractor in Montreal.",
    path: "/services/renovation/drain-francais-fondation",
    ogAlt: "New French drain laid along the foundation of a brick house",
  },
  breadcrumbs: [
    { name: "Home", url: SITE.url + "/" },
    { name: "Services", url: SITE.url + "/services" },
    { name: "Renovation", url: SITE.url + "/services/renovation" },
    {
      name: "French drain and foundation",
      url: SITE.url + "/services/renovation/drain-francais-fondation",
    },
  ],
  service: {
    name: "French drain and foundation repair",
    description:
      "French drain replacement, foundation wall waterproofing, crack injection, backwater valves and sump pumps, coordinated by a general contractor holding RBQ subclasses 1.2, 1.3 and 7 (waterproofing).",
    url: SITE.url + "/services/renovation/drain-francais-fondation",
    serviceType: "French drain and foundation waterproofing",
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
          heading: "French drain and foundation repair in the West Island",
          description:
            "We find where the water comes from, then coordinate the digging, drain, membrane and backfill under one contract.",
          actions: [
            {
              label: "Request a quote",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "After water damage",
              href: "/services/renovation/apres-sinistre",
              variant: "ghost",
            },
          ],
          badges: ["One contract"],
          image: {
            src: "/images/generated/renovation/renovation-drain-fondation-hero-01.webp",
            alt: "Trench along a foundation with a membrane and a new drain",
          },
          imageSide: "left",
          caption: "West Island and Laval homes",
        },
      },
    },
    {
      id: "travaux",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "The foundation work we coordinate",
          columns: "2",
          items: [
            {
              title: "French drain",
              icon: "shovel",
              bullets: [
                "We inspect the existing drain with a camera",
                "We lay a new perforated drain in clean stone",
                "We connect it to the sump or city sewer as required",
              ],
            },
            {
              title: "Waterproofing",
              icon: "droplets",
              bullets: [
                "We dig the foundation wall down to the footing",
                "We fasten a dimpled membrane against the concrete",
                "We backfill with a slope that sheds water away",
              ],
            },
            {
              title: "Foundation cracks",
              icon: "brickWall",
              bullets: [
                "We inject cracks from inside, with no digging",
                "We bring in an engineer for a horizontal crack",
                "We redo damaged parging and concrete corners",
              ],
            },
            {
              title: "Sewer backup",
              icon: "wrench",
              bullets: [
                "We install a backwater valve on the main drain",
                "We open the slab where needed, then pour new concrete",
                "We replace or add a sump pump",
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
          heading: "How we stop water in the basement",
          steps: [
            {
              number: "1",
              title: "Diagnosis",
              description:
                "Drain, crack, lot grading or backup: we find the real cause.",
            },
            {
              number: "2",
              title: "Written price",
              description:
                "Digging, drain, membrane and restoration are priced separately.",
            },
            {
              number: "3",
              title: "Excavation",
              description:
                "A licensed subcontractor digs along the affected walls.",
            },
            {
              number: "4",
              title: "Drain and membrane",
              description:
                "New drain, clean stone and membrane, then compacted backfill.",
            },
            {
              number: "5",
              title: "Restoration",
              description:
                "Yard, driveway and basement put back in order before we leave.",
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
          heading: "Inject a crack or replace the drain",
          intro:
            "Basement water has several causes. These signs guide the diagnosis before anyone digs.",
          items: [
            {
              title: "Water at the base of one wall",
              description: "a crack or the lot grading is often the cause.",
            },
            {
              title: "Water along several walls",
              description: "the French drain is likely clogged or crushed.",
            },
            {
              title: "Orange sludge in the sump",
              description: "iron ochre is clogging the drain, flushing may be enough.",
            },
            {
              title: "Water rising through the floor drain",
              description: "that is a sewer backup, you need a backwater valve.",
            },
          ],
          actions: [
            {
              label: "Finish the basement",
              href: "/services/renovation/sous-sol",
              variant: "ghost",
            },
            {
              label: "Request a quote",
              href: "/contact",
              variant: "primary",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-drain-fondation-approach-01.webp",
            alt: "Foundation crack prepared for injection in a basement",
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
          heading: "French drain and foundation questions",
          items: [
            {
              q: "How much does a French drain cost?",
              a: "The price depends on the length of wall to dig out, the depth, machine access and what has to be restored afterwards: driveway, deck or flower beds. We price it in writing after the diagnosis.",
            },
            {
              q: "How do I know if my French drain is clogged?",
              a: "Water at the base of several walls, a damp smell or a sump that no longer fills are signs. A camera inspection shows the real condition of the drain before anyone decides to dig.",
            },
            {
              q: "Do I need a permit to replace a French drain?",
              a: "Many cities and boroughs require one for excavation or for connecting to the sewer. We check your city's rules and file the application before digging.",
            },
            {
              q: "Is a crack in my foundation serious?",
              a: "A thin vertical crack often comes from concrete shrinkage and is repaired by injection. A horizontal, stair-step or widening crack needs an engineer's opinion before any work. We coordinate it.",
            },
            {
              q: "Will my insurance pay for the work?",
              a: "Drain wear is rarely covered. Sewer backup damage often is, if your policy includes that endorsement. We document the damage with photos for your claim.",
            },
          ],
        },
      },
    },
    zoneLinksBlock("en", "French drain and foundation work in your city"),
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "Water in the basement or a crack that keeps growing?",
          intro:
            "We find the cause on site, then you get a written price.",
          service: "drain-fondation",
          submitLabel: "Request my quote",
        },
      },
    },
  ],
};
