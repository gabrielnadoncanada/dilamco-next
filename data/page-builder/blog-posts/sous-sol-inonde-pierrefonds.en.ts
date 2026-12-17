// Local article: flooded basement in Pierrefonds-Roxboro (Rivière des Prairies).
// Sources and prices: see the FR file (sous-sol-inonde-pierrefonds.ts).

import type { BlogPost } from "@/features/blog/model";

export const post: BlogPost = {
  slug: "sous-sol-inonde-pierrefonds",
  locale: "en",
  category: "sinistre",
  publishedAt: "2026-12-17",
  title: "Flooded basement in Pierrefonds-Roxboro: rebuilding near the river",
  metaTitle: "Flood damage rebuild in Pierrefonds-Roxboro",
  description:
    "Rebuilding a flooded basement in Pierrefonds-Roxboro: flood zones, the mandatory backwater valve, borough permits and prices after the 2026 flood.",
  excerpt:
    "What changes when the basement to rebuild is in Pierrefonds or Roxboro, close to the Rivière des Prairies.",
  cover: {
    src: "/images/generated/services/service-renovation-project-02.webp",
    alt: "Basement rebuild after water damage in Pierrefonds-Roxboro",
  },
  body: [
    {
      type: "callout",
      title: "In short",
      items: [
        "First check whether the address is in a flood zone: Québec's map answers by address.",
        "In Montréal, a backwater valve is mandatory (by-law 11-010).",
        "Dilamco, a general contractor with RBQ licence 8306-0806-27, has its office on rue Larocque, inside the borough.",
      ],
    },
    {
      type: "h2",
      text: "Why Pierrefonds-Roxboro is a special case",
    },
    {
      type: "p",
      text: "The Rivière des Prairies runs along the borough. According to the City of Montréal, areas flooded by the river, the water table or the basement in 2017 and 2019 can flood again. A basement rebuilt here has to survive another spring flood, not just a sewer backup.",
    },
    {
      type: "p",
      text: "During a flood, the borough does not hand out sandbags to everyone: each owner buys their own. Pallets are delivered only in sectors where the special intervention plan (PPI) is activated.",
    },
    {
      type: "h2",
      text: "Before rebuilding: three local checks",
    },
    {
      type: "ol",
      items: [
        "**The flood zone.** The Québec government's interactive map tells you, by address or lot number, whether the property is in a flood zone. The answer changes what can be rebuilt and with which materials.",
        "**The backwater valve.** Montréal's by-law 11-010 requires one on every plumbing fixture in the basement. The City advises checking it twice a year and keeping it reachable, so not under the new floor.",
        "**Where the water came from.** River, water table, backup or crack: each cause has its own fix, and we deal with it before closing a wall.",
      ],
    },
    {
      type: "h2",
      text: "The borough permit",
    },
    {
      type: "p",
      text: "Redoing a livable basement often needs a permit, especially when plumbing moves. In Pierrefonds-Roxboro, you apply at the permit counter at 13665 boulevard de Pierrefonds. For plumbing, the City asks for a plumber who is a CMMTQ member and a certificate of conformity with the invoice.",
    },
    {
      type: "h2",
      text: "What the rebuild costs here",
    },
    {
      type: "p",
      text: "For 350 to 1,100 sq. ft. basements hit by the June 2026 flood, our quotes ranged from $35,000 to $85,000 before taxes. The total goes past $100,000 when the furnace must also be replaced or a bathroom added. The general steps, from drying to the insurance claim, are in our article on the [basement after water damage](/blogue/sous-sol-apres-degat-eau).",
    },
    {
      type: "p",
      text: "For buildings of five units or fewer, the City's Rénoplex program can subsidize flood protection work of $500 or more, depending on the property's value.",
    },
    {
      type: "h2",
      text: "Materials for a riverside basement",
    },
    {
      type: "ul",
      items: [
        "Rigid insulation glued to the concrete instead of batts",
        "Moisture-resistant drywall at the bottom of the walls",
        "Vinyl or ceramic flooring, never laminate",
        "Valve and sump pump reachable through an access hatch",
        "Basement wiring on circuits you can shut off without going downstairs",
      ],
    },
    {
      type: "p",
      text: "For a full project in the borough, see our [Pierrefonds-Roxboro](/zones/pierrefonds-roxboro) page and our [post-disaster reconstruction](/services/renovation/apres-sinistre) service.",
    },
  ],
  faq: {
    heading: "Flooded basement questions in Pierrefonds",
    items: [
      {
        q: "My Roxboro house flooded in 2017. Should I rebuild differently?",
        a: "Yes. The City warns that these sectors can flood again. We rebuild with materials that tolerate water and keep the valve and pump reachable.",
      },
      {
        q: "Who supplies sandbags in Pierrefonds-Roxboro?",
        a: "The owner. The borough delivers pallets only when the special intervention plan is activated for the sector, and the City asks people not to call 311 for sandbags.",
      },
      {
        q: "Does Dilamco do pumping and drying?",
        a: "No. A specialized firm dries the space first. We rebuild afterwards, with a detailed quote your insurer can compare line by line.",
      },
    ],
  },
  related: {
    heading: "Read next",
    items: [
      {
        title: "Pierrefonds-Roxboro",
        href: "/zones/pierrefonds-roxboro",
        description: "Our borough, on rue Larocque",
      },
      {
        title: "Post-disaster reconstruction",
        href: "/services/renovation/apres-sinistre",
        description: "What we rebuild once it's dry",
      },
      {
        title: "Basement finishing",
        href: "/services/renovation/sous-sol",
        description: "Insulation, drainage and permits",
      },
    ],
  },
  sources: [
    {
      title: "Ville de Montréal, « Crue printanière – Pierrefonds-Roxboro »",
      url: "https://montreal.ca/articles/crue-printaniere-pierrefonds-roxboro-4810",
    },
    {
      title: "Ville de Montréal, « Clapet antiretour : la clé pour prévenir refoulement d'égout et inondation »",
      url: "https://montreal.ca/articles/clapet-antiretour-la-cle-pour-prevenir-refoulement-degout-et-inondation-27249",
    },
    {
      title: "Gouvernement du Québec, « Vérifier si une propriété est en zone inondable »",
      url: "https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/eau/zones-inondables-mobilite-rives-littoral/verifier-propriete",
    },
  ],
  cta: {
    heading: "A basement to rebuild in Pierrefonds-Roxboro?",
    intro: "Our office is in the borough. We come and assess the damage once the space is dry.",
  },
};
