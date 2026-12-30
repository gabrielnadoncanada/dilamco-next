// Prix du marché affichés (section « prix » et FAQ), sources lues le 2026-12-17 :
// - Construction Précellence, « Agrandissement maison Montréal » (modifiée le 2026-04-29) :
//   1 étage 12x12 dès 125 000 $ (moy. 150 000 $), 12x25 dès 170 000 $ (moy. 200 000 $),
//   sous-sol semi-fini compris ; 2 étages 12x12 dès 150 000 $, 12x25 dès 225 000 $
//   (moy. 260 000 $) ; garage 12x25 dès 130 000 $ : https://precellence.com/services/agrandissement/
// - RenoQuotes (Soumission Rénovation), « Home addition cost in Toronto vs Montreal, 2026 guide »
//   (mis à jour le 2026-01-27), Montréal : ajout d'étage 175 $ à 400 $/pi², budget total
//   100 000 $ à 300 000 $ : https://renoquotes.com/en/blog/how-much-does-a-home-addition-cost-in-toronto-vs-montreal-2026-guide
// - Billdr, « Home addition cost Montreal » (sans date, lu le 2026-12-17) : rallonge sur
//   fondation 450 $/pi², ajout d'étage 375 $/pi² : https://www.billdr.ai/guides/home-renovation/home-addition-cost-montreal
// - RenoAssistance, « Cost of adding a second story » (2024) : Montréal 180 à 300 $/pi².
// Section « pieux » (2026-12-30) : fourchettes de Centris (17 avril 2025, tout le Québec),
//   déjà publiées dans blog-posts/permis-agrandissement-maison.ts. La page ne dit pas que
//   Dilamco fait des rallonges sur pieux ou des pièces 4 saisons : à confirmer avec Sean.
// Gabriel (2026-12-17) : les prix d'agrandissement de Dilamco sont ceux du marché.

import type { PageTemplateData } from "@/features/page-builder";
import { zoneLinksBlock } from "./zone-links";
import { SITE } from "@/seo/schema/site";

export const agrandissementMaisonPage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Agrandissement de maison, Ouest-de-l'Île et Montréal",
    description:
      "Agrandissement de maison dans l'Ouest-de-l'Île : de 125 000 $ à 200 000 $ pour une rallonge d'un étage en 2026. Plans et permis gérés pour vous.",
    path: "/services/renovation/agrandissement-de-maison",
    ogAlt: "Agrandissement de maison par un entrepreneur général",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Services", url: SITE.url + "/services" },
    { name: "Rénovation", url: SITE.url + "/services/renovation" },
    {
      name: "Agrandissement de maison",
      url: SITE.url + "/services/renovation/agrandissement-de-maison",
    },
  ],
  service: {
    name: "Agrandissement de maison",
    description:
      "Agrandissement résidentiel par un entrepreneur général : vérification du zonage, permis de construction, plans d'ingénieur, fondations, structure, enveloppe, raccordements et finition intérieure.",
    url: SITE.url + "/services/renovation/agrandissement-de-maison",
    serviceType: "Agrandissement résidentiel",
    areaServed: [
      "Montréal",
      "Ouest-de-l'Île",
      "Laval",
      "Rive-Sud",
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
          heading: "Agrandissement de maison, du zonage à la finition",
          description:
            "Rallonge, extension ou étage de plus : zonage, plans, fondation et raccord à votre maison, avec un seul entrepreneur.",
          actions: [
            {
              label: "Estimation gratuite",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Rénovation clé en main",
              href: "/services/renovation",
              variant: "ghost",
            },
          ],
          badges: ["Permis de construction", "Plans d'ingénieur"],
          image: {
            src: "/images/generated/renovation/renovation-extension-hero-01.webp",
            alt: "Agrandissement résidentiel en construction",
          },
          imageSide: "left",
          caption: "Agrandissements, Ouest-de-l'Île et Laval",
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
          heading: "Préparez votre agrandissement"
        }
      }
    },
    {
      id: "included",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "Ce qui est inclus dans un agrandissement",
          columns: "2",
          items: [
            {
              title: "Vérifications et permis",
              icon: "fileCheck",
              bullets: [
                "On lit les distances à respecter et la hauteur permise",
                "Les plans signés par l'ingénieur partent avec la demande",
              ],
            },
            {
              title: "Creusage et fondation",
              icon: "hardHat",
              bullets: [
                "On coule les semelles plus bas que le niveau de gel",
                "On pose le drain et on imperméabilise la fondation",
              ],
            },
            {
              title: "Charpente, murs et toit",
              icon: "building2",
              bullets: [
                "On monte la charpente selon les plans de l'ingénieur",
                "Toit, fenêtres et revêtement agencés à votre maison",
              ],
            },
            {
              title: "Raccordements et finition",
              icon: "wrench",
              bullets: [
                "On prolonge le chauffage, la ventilation et les circuits",
                "On pose le gypse, on peint et on met les planchers de niveau",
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
          heading: "Les étapes d'un agrandissement",
          steps: [
            {
              number: "1",
              title: "Vérification du terrain",
              description:
                "On lit le zonage et votre certificat de localisation.",
            },
            {
              number: "2",
              title: "Plans et ingénieur",
              description:
                "Un ingénieur calcule les charges et signe les plans de construction.",
            },
            {
              number: "3",
              title: "Permis et contrat",
              description:
                "On dépose le dossier à la ville et on signe l'échéancier avec vous.",
            },
            {
              number: "4",
              title: "Fondation et structure",
              description:
                "On creuse, on coule la fondation, on monte la charpente et le toit.",
            },
            {
              number: "5",
              title: "Raccordements et finition",
              description:
                "On prolonge les services, on fait inspecter, puis on finit les murs.",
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
          heading: "Combien coûte un agrandissement de maison",
          tiles: [
            {
              title: "Rallonge d'un étage",
              price: "125 000 $ à 200 000 $",
              hint: "de 12 x 12 à 12 x 25 pi, sur fondation",
              includes: [
                "Fondation et sous-sol semi-fini",
                "Charpente, toit et revêtement",
              ],
            },
            {
              title: "Rallonge de deux étages",
              price: "150 000 $ à 260 000 $",
              featured: true,
              hint: "même surface au sol, sur deux niveaux",
              includes: [
                "Fondation calculée pour deux niveaux",
                "Escalier et plancher du haut",
              ],
            },
            {
              title: "Ajout d'un étage",
              price: "175 $ à 400 $ le pi²",
              hint: "si la fondation peut le porter",
              includes: [
                "Fondation vérifiée par l'ingénieur",
                "Ancien toit retiré, nouveau toit posé",
              ],
            },
          ],
          note: "Nous suivons les prix du marché du grand Montréal en 2026, avant permis. Le prix ferme est écrit dans votre soumission.",
        },
      },
    },
    {
      id: "pieux",
      content: {
        type: "grid",
        variant: "price-tiles",
        props: {
          heading: "Rallonge sur pieux et 4 saisons : prix au pi²",
          tiles: [
            {
              title: "Rallonge sur pieux",
              price: "225 $ à 335 $ le pi²",
              hint: "45 000 $ à 67 000 $ pour 200 pi²",
              includes: [
                "Moins cher qu'une fondation de béton",
                "Pas de sous-sol sous la pièce",
              ],
            },
            {
              title: "Solarium 4 saisons sur pieux",
              price: "225 $ à 350 $ le pi²",
              hint: "45 000 $ à 70 000 $ pour 200 pi²",
              includes: [
                "Pièce utilisable toute l'année",
                "Permis requis, comme toute rallonge",
              ],
            },
            {
              title: "Rallonge sur fondation",
              price: "250 $ à 450 $ le pi²",
              hint: "50 000 $ à 90 000 $ pour 200 pi²",
              includes: [
                "Sous-sol sous la nouvelle pièce",
                "Le type chiffré dans nos fourchettes",
              ],
            },
          ],
          note: "Prix de Centris pour tout le Québec, avant taxes. Ils excluent les plans, le permis et le raccord à la maison. Nos fourchettes plus haut sont pour une fondation.",
          action: {
            label: "Voir tous les prix au pi²",
            href: "/blogue/permis-agrandissement-maison",
            variant: "ghost",
          },
        },
      },
    },
    {
      id: "types",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Les types d'agrandissement possibles",
          intro:
            "Le zonage et la taille du terrain décident de ce qui est possible.",
          items: [
            {
              title: "Rallonge à l'arrière",
              description: "la plus courante, si la cour le permet.",
            },
            {
              title: "Rallonge sur le côté",
              description: "selon la distance avec le terrain du voisin.",
            },
            {
              title: "Ajout d'un étage",
              description: "possible si la fondation peut porter le poids ajouté.",
            },
            {
              title: "Suite parentale ou garage",
              description: "une pièce attachée à la maison et chauffée avec elle.",
            },
          ],
          actions: [
            {
              label: "Coût du permis par ville",
              href: "/blogue/permis-agrandissement-maison",
              variant: "ghost",
            },
            {
              label: "Parler de votre projet",
              href: "/contact",
              variant: "primary",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-approach-01.webp",
            alt: "Chantier d'agrandissement raccordé à une maison existante",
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
          heading: "Questions sur l'agrandissement de maison",
          items: [
            {
              q: "Mon terrain permet-il un agrandissement ?",
              a: "Le zonage fixe les distances à respecter, la part du terrain occupée et la hauteur permise. On le lit avec votre certificat de localisation.",
            },
            {
              q: "Faut-il un permis pour agrandir une maison ?",
              a: "Toujours. Il faut un permis de construction, déposé avec les plans de structure, les coupes et les élévations.",
            },
            {
              q: "Combien coûte un agrandissement de maison ?",
              a: "Dans le grand Montréal en 2026, une rallonge d'un étage de 12 x 12 à 12 x 25 pi coûte de 125 000 $ à 200 000 $, et un ajout d'étage de 175 $ à 400 $ le pi². Le permis s'ajoute : de 8 $ à 14,75 $ par tranche de 1 000 $ de travaux.",
            },
            {
              q: "Ai-je besoin d'un ingénieur ?",
              a: "Dans presque tous les cas. Les semelles, la charpente et la poutre de remplacement demandent un calcul de charges signé.",
            },
            {
              q: "Combien de temps prend un agrandissement ?",
              a: "On compte en mois. La Ville analyse le permis en 30 jours environ, et en 4 mois au moins à Beaconsfield si l'ajout se voit de la rue. Les plans prennent souvent autant de temps que la fondation.",
            },
            {
              q: "Agrandir ou construire neuf ?",
              a: "Nous ne construisons pas de maisons neuves : notre licence RBQ couvre la rénovation et l'agrandissement d'une maison existante.",
            },
          ],
        },
      },
    },
    zoneLinksBlock("fr", "Agrandissement de maison dans votre ville"),
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "Faites valider votre projet d'agrandissement",
          intro:
            "On commence par lire le zonage et la fondation pour savoir ce qui est permis chez vous.",
          service: "agrandissement",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
