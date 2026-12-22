// Page zone : Dollard-des-Ormeaux (DDO).
// Sources consultées le 2026-09-18 :
// - Ville de Dollard-des-Ormeaux, « Règlements municipaux » (plan d'urbanisme R-2024-190
//   en vigueur le 24 avril 2025, règlement de zonage R-2025-199 en vigueur le 16 mai 2025) :
//   https://ville.ddo.qc.ca/en/my-city/municipal-by-laws/
// - Ville de Dollard-des-Ormeaux, révision du programme d'urbanisme :
//   https://ville.ddo.qc.ca/en/special-projects/urban-planning-programme/
// - Ville de Dollard-des-Ormeaux, « Nous joindre » (hôtel de ville, 12001 boul. De Salaberry,
//   514 684-1010 ; permis et inspections 514 684-6899) : https://ville.ddo.qc.ca/en/contact-us/
// - Portail de demandes de permis en ligne : https://dollard-des-ormeaux.edemandes.com/
// - Wikipédia, « Dollard-des-Ormeaux » (48 403 hab. en 2021, 15,1 km2, 1 800 hab. au début des
//   années 1960, ~40 000 au début des années 1980, parc Centennial de 48 ha inauguré en 1976) :
//   https://fr.wikipedia.org/wiki/Dollard-des-Ormeaux
// - Ville de Dollard-des-Ormeaux, plan de la ville (secteurs Saint-Jean, Westpark, Sunnybrooke ;
//   rues Spring Garden, Hyman, boul. Sunnybrooke) :
//   https://ville.ddo.qc.ca/ma-municipalite/plan-de-la-ville
// Permis d'agrandissement (consulté le 2026-11-24) :
// - Règlement R-2025-211 sur les tarifs 2026 : rénovation ou agrandissement, résidentiel de
//   12 logements et moins, 100 $ jusqu'à 24 999 $, 11 $/1 000 $ à partir de 25 000 $ :
//   https://ville.ddo.qc.ca/wp-content/uploads/2025/12/TARIFS_R-2025-211_CODIFIE.pdf
// - Règlement PIIA 99-875, art. 5.1.1 (tout agrandissement d'un bâtiment principal) :
//   https://ville.ddo.qc.ca/wp-content/uploads/2021/07/PIIA_99-875_CODIFIE.pdf
// - Règlement R-2026-217 sur les permis, art. 80 (30 jours après le dossier complet) :
//   https://ville.ddo.qc.ca/wp-content/uploads/2024/01/Reglement_R-2026-217_Permis_certificats.pdf

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneDollardDesOrmeauxPage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Entrepreneur général et agrandissement, Dollard-des-Ormeaux",
    description:
      "Agrandissement de maison à Dollard-des-Ormeaux : rallonge sur bungalow ou split-level, demande au comité d'urbanisme préparée. Cuisine et sous-sol aussi.",
    path: "/zones/dollard-des-ormeaux",
    ogAlt: "Rénovation résidentielle à Dollard-des-Ormeaux par Dilamco",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Zones desservies", url: SITE.url + "/zones" },
    {
      name: "Dollard-des-Ormeaux",
      url: SITE.url + "/zones/dollard-des-ormeaux",
    },
  ],
  service: {
    name: "Entrepreneur général à Dollard-des-Ormeaux",
    description:
      "Rénovation résidentielle complète à Dollard-des-Ormeaux : cuisine, salle de bain, sous-sol, agrandissement et transformation, par un entrepreneur général licencié RBQ.",
    url: SITE.url + "/zones/dollard-des-ormeaux",
    serviceType: "Rénovation résidentielle",
    areaServed: [
      "Dollard-des-Ormeaux",
      "Westpark",
      "Sunnybrooke",
      "Secteur Saint-Jean",
      "Lake Road",
      "Ouest-de-l'Île",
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
          eyebrow: "Entrepreneur général à",
          heading: "Dollard-des-Ormeaux",
          description:
            "Agrandissement de maison, cuisine et sous-sol à Dollard-des-Ormeaux, par un entrepreneur général licencié basé à dix minutes.",
          actions: [
            {
              label: "Soumission gratuite",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Voir la cuisine",
              href: "/services/renovation/cuisine",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-cuisine-hero-01.webp",
            alt: "Illustration : cuisine rénovée dans une maison",
          },
          facts: [
            {
              label: "Notre base",
              value: "Pierrefonds-Roxboro, à dix minutes de DDO",
            },
            {
              label: "Où demander le permis",
              value: "Hôtel de ville, 12001, boul. De Salaberry",
            },
            {
              label: "Type de maisons",
              value: "Des bungalows et des split-levels de 1960 à 1985",
            },
            {
              label: "Premier retour",
              value: "Nous répondons en 24 à 48 heures ouvrables",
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
          heading: "Les maisons de Dollard-des-Ormeaux, en bref",
          rows: [
            {
              label: "Ce qui a changé récemment",
              value:
                "Le nouveau plan d'urbanisme s'applique depuis le 24 avril 2025 et le nouveau zonage depuis le 16 mai 2025.",
            },
            {
              label: "Particularité locale",
              value:
                "Les quartiers se sont bâtis par vagues, de Sunnybrooke à Westpark puis au secteur Saint-Jean.",
            },
            {
              label: "Projets courants",
              value:
                "Ouvrir le mur central, refaire une salle de bain, finir un sous-sol, ajouter une rallonge.",
            },
          ],
          image: {
            src: "/images/generated/spaces/space-bath-hero-01.webp",
            alt: "Illustration : salle de bain refaite dans un split-level",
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
          heading: "Combien coûte agrandir à Dollard-des-Ormeaux",
          intro:
            "Prix du marché du grand Montréal en 2026, puis le tarif et les étapes propres à DDO.",
          items: [
            {
              title: "Rallonge d'un étage",
              description: "de 125 000 $ à 200 000 $, de 12 x 12 à 12 x 25 pi",
            },
            {
              title: "Ajout d'un étage",
              description: "de 175 $ à 400 $ le pi², si la fondation le porte",
            },
            {
              title: "Permis de DDO",
              description: "100 $ sous 25 000 $ de travaux, puis 11 $ par 1 000 $",
            },
            {
              title: "Comité d'urbanisme",
              description: "tout agrandissement y passe, puis le conseil l'approuve",
            },
            {
              title: "Délai",
              description: "30 jours pour la Ville, une fois le dossier complet",
            },
          ],
          actions: [
            {
              label: "Voir l'agrandissement",
              href: "/services/renovation/agrandissement-de-maison",
              variant: "primary",
            },
            {
              label: "Permis par ville",
              href: "/blogue/permis-agrandissement-maison",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-approach-01.webp",
            alt: "Illustration : plans d'agrandissement étalés sur une table de chantier",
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
          heading: "Nos services à Dollard-des-Ormeaux",
          items: [
            {
              title: "Cuisine",
              href: "/services/renovation/cuisine",
              description:
                "On dimensionne la poutre avant d'ouvrir le mur central d'un split-level",
              image: {
                src: "/images/realisations/cuisine-aire-ouverte-ilot-colonnes-01.webp",
                alt: "Cuisine à aire ouverte avec îlot et colonnes de rangement",
              },
              footerCtaLabel: "Voir la cuisine",
            },
            {
              title: "Sous-sol",
              href: "/services/renovation/sous-sol",
              description:
                "On refait l'isolation et le pare-vapeur selon le code actuel, pas celui de 1975",
              image: {
                src: "/images/generated/spaces/space-sous-sol-hero-01.webp",
                alt: "Illustration : sous-sol aménagé en salle familiale",
              },
              footerCtaLabel: "Voir le sous-sol",
            },
            {
              title: "Agrandissement",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "On valide la rallonge ou le solarium sous le règlement de zonage de 2025",
              image: {
                src: "/images/generated/renovation/renovation-extension-hero-01.webp",
                alt: "Illustration : agrandissement arrière d'une maison",
              },
              footerCtaLabel: "Voir l'agrandissement",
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
          heading: "Aussi desservies près de Dollard-des-Ormeaux",
          columns: "3",
          items: [
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
            },
            { title: "Kirkland", href: "/zones/kirkland" },
            { title: "Pointe-Claire", href: "/zones/pointe-claire" },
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
          heading: "Questions fréquentes à Dollard-des-Ormeaux",
          items: [
            {
              q: "Combien coûte agrandir une maison à Dollard-des-Ormeaux ?",
              a: "Sur un bungalow ou un split-level de DDO, une rallonge d'un étage de 12 x 12 à 12 x 25 pi se situe entre 125 000 $ et 200 000 $ aux prix du marché de 2026, et entre 150 000 $ et 260 000 $ sur deux étages. Le permis et l'avis du comité d'urbanisme sont détaillés plus bas.",
            },
            {
              q: "Le nouveau zonage de 2025 change-t-il mon projet à DDO ?",
              a: "Peut-être. Les marges, les hauteurs et la position du bâtiment ont été revues quand le règlement est entré en vigueur, le 16 mai 2025. Nous lisons la fiche de votre zone avant de faire dessiner quoi que ce soit.",
            },
            {
              q: "Quels documents la Ville demande-t-elle pour un permis à DDO ?",
              a: "Des croquis, des plans ou des dessins détaillés qui montrent clairement les travaux. Le dépôt se fait en ligne ou au 12001, boulevard De Salaberry. Nous préparons la demande et nous répondons à l'inspecteur.",
            },
            {
              q: "Peut-on ouvrir le mur entre la cuisine et le salon à DDO ?",
              a: "Souvent oui, mais rarement sans travail de structure. Dans les split-levels du secteur Sunnybrooke, ce mur porte souvent le plancher de l'étage. La poutre et les colonnes sont calculées avant la signature.",
            },
            {
              q: "Combien coûte une cuisine à Dollard-des-Ormeaux ?",
              a: "Le plus souvent entre 35 000 $ et 50 000 $, structure, électricité et plomberie comprises. Les mandats plus modestes partent vers 25 000 $. Le budget est arrêté au contrat, après la visite.",
            },
            {
              q: "Combien coûte un permis d'agrandissement à DDO ?",
              a: "100 $ jusqu'à 24 999 $ de travaux, puis 11 $ par tranche de 1 000 $. À DDO, l'apparence de tout agrandissement est jugée par le comité d'urbanisme, puis approuvée par le conseil. Une fois le dossier complet, la Ville dispose de 30 jours pour délivrer ou refuser le permis.",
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
          heading: "Un chantier à Dollard-des-Ormeaux ?",
          intro:
            "Dix minutes nous séparent de votre rue. On passe voir, puis on chiffre.",
          city: "Dollard-des-Ormeaux",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
