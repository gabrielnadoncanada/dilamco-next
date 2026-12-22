// Page zone : Pointe-Claire.
// Sources consultées le 2026-09-18 :
// - Ville de Pointe-Claire, « Comptoir urbanisme » (Service d'urbanisme, hôtel de ville,
//   451, boul. Saint-Jean ; 514 630-1206 ; urbanisme@pointe-claire.ca) :
//   https://www.pointe-claire.ca/territoire-et-urbanisme/lieux-et-secteurs-de-pointe-claire/trouvez-un-lieu/hotel-de-ville/comptoir-urbanisme
// - Ville de Pointe-Claire, « Plans d'implantation et d'intégration architecturale (PIIA) » :
//   https://www.pointe-claire.ca/territoire-et-urbanisme/plan-durbanisme-et-zonage/plans-dimplantation-et-dintegration-architecturale-piia
// - Ville de Pointe-Claire, règlement sur les PIIA PC-2787 (codification 2024-12-10) :
//   https://www.pointe-claire.ca/assets/images/Documents/pc-2787_piia_codif_2024-12-10.pdf
// - Ville de Pointe-Claire, règlement de zonage PC-2775 (codification 2024-12-10) :
//   https://www.pointe-claire.ca/assets/images/Documents/pc-2775_zonage_codif_2024-12-10.pdf
// - Ville de Pointe-Claire, « Comment obtenir un permis de construction » (2025) :
//   https://www.pointe-claire.ca/assets/images/Documents/pro_permis_construire-r_fr_2025.pdf
// - Ville de Pointe-Claire, carte interactive et districts (Cedar/Le Village, Lakeside, Valois,
//   Cedar Park Heights, Lakeside Heights, Seigneurie, Northview, Oneida) :
//   https://www.pointe-claire.ca/territoire-et-urbanisme/lieux-et-secteurs-de-pointe-claire/carte-interactive
// - Wikipédia, « Pointe-Claire » (33 488 hab. en 2021, 34,7 km2, origines au XVIIe siècle,
//   municipalité en 1854, ville en 1911, chemins de fer 1853 et 1887, moulin et église
//   Saint-Joachim) : https://fr.wikipedia.org/wiki/Pointe-Claire
// Permis d'agrandissement (consulté le 2026-11-24) :
// - « Comment obtenir un permis de construction » (2026) : 13 $/1 000 $ (min. 80 $), valeur d'au
//   moins 1 410 $/m² de plancher ; dépôt 3 120 $ (≥ 50 % de la superficie) ou 645 $ (< 50 %) ;
//   sceau d'architecte ou de technologue au-delà d'un tiers de superficie ou pour un étage ajouté ;
//   permis en 30 jours si le dossier est complet, plus long sous PIIA :
//   https://www.pointe-claire.ca/assets/images/Documents/PRO_permis_construire-R_FR_2026.pdf

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zonePointeClairePage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Agrandissement et salle de bain à Pointe-Claire",
    description:
      "Agrandissement de maison et salle de bain à Pointe-Claire. Entrepreneur général licencié RBQ, dossiers PIIA du Village pris en charge, cuisine aussi.",
    path: "/zones/pointe-claire",
    ogAlt: "Rénovation résidentielle à Pointe-Claire par Dilamco",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Zones desservies", url: SITE.url + "/zones" },
    { name: "Pointe-Claire", url: SITE.url + "/zones/pointe-claire" },
  ],
  service: {
    name: "Entrepreneur général à Pointe-Claire",
    description:
      "Rénovation résidentielle, agrandissement et transformation à Pointe-Claire, incluant les secteurs assujettis au règlement sur les PIIA, par un entrepreneur général licencié RBQ.",
    url: SITE.url + "/zones/pointe-claire",
    serviceType: "Rénovation résidentielle",
    areaServed: [
      "Pointe-Claire",
      "Village de Pointe-Claire",
      "Valois",
      "Cedar Park",
      "Lakeside",
      "Northview",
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
          heading: "Pointe-Claire",
          description:
            "Agrandissement de maison et rénovation intérieure à Pointe-Claire, du Village ancien aux quartiers d'après-guerre.",
          actions: [
            {
              label: "Soumission gratuite",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Voir la salle de bain",
              href: "/services/renovation/salle-de-bain",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-bath-hero-01.webp",
            alt: "Illustration : salle de bain rénovée dans une maison",
          },
          facts: [
            {
              label: "Notre base",
              value: "Pierrefonds-Roxboro, à vingt minutes de Pointe-Claire",
            },
            {
              label: "Où demander le permis",
              value: "Comptoir urbanisme, 451, boul. Saint-Jean",
            },
            {
              label: "Type de maisons",
              value: "Des maisons anciennes et des bungalows d'après-guerre",
            },
            {
              label: "Premier retour",
              value: "Un appel de retour en 24 à 48 heures ouvrables",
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
          heading: "Ce qu'il faut savoir avant de rénover à Pointe-Claire",
          rows: [
            {
              label: "Quartiers anciens",
              value:
                "Le Village et le bord du lac gardent des fondations de pierre et des charpentes d'origine.",
            },
            {
              label: "Quartiers d'après-guerre",
              value:
                "Cedar Park Heights, Northview, Oneida et Valois ont été bâtis après 1945.",
            },
            {
              label: "Ce que la Ville vérifie",
              value:
                "Ailleurs, le règlement de zonage fixe les marges, les hauteurs et l'usage permis sur le terrain.",
            },
            {
              label: "Projets courants",
              value:
                "Refaire une salle de bain, ouvrir une cuisine, redresser un plancher, ajouter une rallonge.",
            },
          ],
          image: {
            src: "/images/generated/services/service-renovation-project-03.webp",
            alt: "Illustration : rénovation intérieure d'une maison ancienne",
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
          heading: "Rénover une salle de bain à Pointe-Claire",
          intro:
            "Nos prix publiés, avant taxes, et ce qui les fait monter dans les maisons anciennes.",
          items: [
            {
              title: "Salle d'eau",
              description: "à partir de 10 000 $",
            },
            {
              title: "Salle de bain complète",
              description: "de 15 000 $ à 35 000 $, selon la plomberie et la céramique",
            },
            {
              title: "Maison d'avant 1950",
              description: "à partir de 25 000 $, plomberie et sous-plancher refaits",
            },
            {
              title: "Douche de plain-pied",
              description: "près de 35 000 $, plancher abaissé entre les poutres",
            },
          ],
          actions: [
            {
              label: "Estimer mon budget",
              href: "/blogue/cout-renovation-salle-de-bain",
              variant: "primary",
            },
            {
              label: "Voir la salle de bain",
              href: "/services/renovation/salle-de-bain",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/realisations/salle-de-bain-vanite-miroir-del-quartz-01.webp",
            alt: "Vanité en quartz et miroir éclairé, chantier Dilamco",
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
          heading: "Combien coûte agrandir à Pointe-Claire",
          intro:
            "Les prix du marché du grand Montréal en 2026, plus ce que la Ville de Pointe-Claire exige au dépôt du permis.",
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
              title: "Permis de Pointe-Claire",
              description: "13 $ par 1 000 $, calculé sur au moins 1 410 $ par m² ajouté",
            },
            {
              title: "Dépôt",
              description: "645 $ si l'ajout fait moins de la moitié de la maison, 3 120 $ sinon",
            },
            {
              title: "Exemple",
              description: "pour 150 000 $ de travaux, le permis revient à 1 950 $",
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
            src: "/images/generated/services/service-renovation-project-02.webp",
            alt: "Illustration : rallonge en construction derrière une maison",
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
          heading: "Nos services à Pointe-Claire",
          items: [
            {
              title: "Salle de bain",
              href: "/services/renovation/salle-de-bain",
              description:
                "On remplace la plomberie d'origine jusqu'à l'alimentation d'eau de la maison",
              image: {
                src: "/images/realisations/salle-de-bain-douche-italienne-verre-01.webp",
                alt: "Salle de bain refaite avec douche à l'italienne vitrée",
              },
              footerCtaLabel: "Voir la salle de bain",
            },
            {
              title: "Agrandissement",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "On ajoute une rallonge en suivant les critères d'apparence du Village et des secteurs anciens",
              image: {
                src: "/images/generated/renovation/renovation-extension-approach-01.webp",
                alt: "Illustration : planification d'un agrandissement pour une maison",
              },
              footerCtaLabel: "Voir l'agrandissement",
            },
            {
              title: "Maison ancienne",
              href: "/services/renovation",
              description:
                "On relève les niveaux, la fondation de pierre et la charpente avant de dessiner",
              image: {
                src: "/images/generated/services/service-renovation-hero-01.webp",
                alt: "Illustration : chantier de rénovation",
              },
              footerCtaLabel: "Voir le service",
            },
            {
              title: "Plancher",
              href: "/services/renovation/plancher",
              description:
                "On reprend le sous-plancher et les raccords quand la maison a cent ans",
              image: {
                src: "/images/realisations/plancher-bois-franc-neuf-01.webp",
                alt: "Plancher de bois franc neuf posé par Dilamco",
              },
              footerCtaLabel: "Voir le plancher",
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
          heading: "Aussi desservies près de Pointe-Claire",
          columns: "2",
          items: [
            { title: "Dorval", href: "/zones/dorval" },
            { title: "Beaconsfield", href: "/zones/beaconsfield" },
            { title: "Kirkland", href: "/zones/kirkland" },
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
          heading: "Questions fréquentes à Pointe-Claire",
          items: [
            {
              q: "Mon projet doit-il passer devant un comité à Pointe-Claire ?",
              a: "Si votre maison est dans Le Village ou dans un autre secteur ancien, oui. Un comité d'urbanisme approuve l'apparence des travaux avant le permis. Nous vérifions votre adresse au comptoir urbanisme avant de chiffrer.",
            },
            {
              q: "Cette approbation allonge-t-elle l'échéancier ?",
              a: "Oui. La Ville juge le projet sur des critères d'apparence, ce qui prend plus de temps qu'une demande ordinaire. Ce délai figure à l'échéancier dès la soumission, jamais en cours de chantier.",
            },
            {
              q: "Rénovez-vous les maisons anciennes du Village de Pointe-Claire ?",
              a: "Oui. Nous relevons d'abord les niveaux de plancher, la fondation de pierre et les systèmes ajoutés au fil des ans. Le budget prévoit une marge pour ce qui apparaît à l'ouverture des murs.",
            },
            {
              q: "Combien coûte une salle de bain à Pointe-Claire ?",
              a: "Dans une maison d'avant 1950, la plomberie et le sous-plancher coûtent autant que la finition. Un mandat démarre vers 25 000 $ et la portée se fixe après le relevé. L'estimation est gratuite.",
            },
            {
              q: "Combien coûte un permis d'agrandissement à Pointe-Claire ?",
              a: "13 $ par tranche de 1 000 $ de travaux, calculé sur au moins 1 410 $ par m² ajouté. Le dépôt est de 645 $ si l'ajout fait moins de la moitié de la maison, 3 120 $ sinon. Au-delà d'un tiers de superficie en plus, les plans doivent porter le sceau d'un architecte ou d'un technologue.",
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
          heading: "Un projet à Pointe-Claire ?",
          intro:
            "On vérifie quelles règles s'appliquent à votre adresse, puis on chiffre.",
          city: "Pointe-Claire",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
