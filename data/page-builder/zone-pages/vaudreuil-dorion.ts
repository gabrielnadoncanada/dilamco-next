// Sources locales (consultées le 2026-09-18) :
// - Ville de Vaudreuil-Dorion, « Permis » (Division permis et inspections,
//   450 455-3371, infourbanisme@ville.vaudreuil-dorion.qc.ca ; demande en ligne
//   sur vaudreuil-dorion.edemandes.com ; « Aucun permis n'est délivré sur
//   place » ; paiement de la facture avant délivrance ; tarifs au règlement
//   no 1709) :
//   https://www.ville.vaudreuil-dorion.qc.ca/fr/la-ville/reglementation/permis
// - Ville de Vaudreuil-Dorion, « Services municipaux » (Service de l'urbanisme
//   composé de la Division urbanisme, de la Division permis et inspections et de
//   la Section patrouille municipale) :
//   https://www.ville.vaudreuil-dorion.qc.ca/fr/la-ville/administration-municipale/services-municipaux
// - Ville de Vaudreuil-Dorion, « Règlements et plan d'urbanisme » et « Révision du
//   plan et des règlements d'urbanisme » (PPU Harwood – De Lotbinière, mise à jour
//   du 12 novembre 2025) :
//   https://www.ville.vaudreuil-dorion.qc.ca/fr/la-ville/reglementation/reglements-et-plan-d-urbanisme
// - Ville de Vaudreuil-Dorion, « Portrait de la Ville » et progression de la
//   population depuis 1995 (environ 18 600 habitants en 1995, environ 46 000 en
//   2025) :
//   https://www.ville.vaudreuil-dorion.qc.ca/fr/la-ville/information/portrait-de-la-ville
// - Statistique Canada, Recensement de 2021 : 43 268 habitants, variation de
//   13,5 % par rapport à 2016 :
//   https://www12.statcan.gc.ca/census-recensement/2021/as-sa/fogs-spg/Page.cfm?lang=F&topic=1&dguid=2021A00052471083
// - Licence RBQ 8306-0806-27 (registre RBQ, consulté 2026-09-18).
// Permis d'agrandissement (consulté le 2026-11-24) :
// - Règlement 1709 sur les tarifs (amendement 1709-40, en vigueur le 2026-11-03), art. 8.24.4 :
//   agrandissement d'un usage habitation 3,50 $/m² de superficie de plancher (min. 200 $). Le lien
//   de la page « Permis » (Reg_1709_comp.pdf) est mort ; fichier actuel :
//   https://www.ville.vaudreuil-dorion.qc.ca/uploads/sections/La_Ville/Reglementation/Reglements_generaux/Reg_1709_comp-40_finale.pdf

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneVaudreuilDorionPage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Entrepreneur général et agrandissement à Vaudreuil-Dorion",
    description:
      "Agrandissement de maison à Vaudreuil-Dorion : pièce ou garage ajouté, permis déposé à la Ville. Sous-sol et cuisine aussi, par un entrepreneur général RBQ.",
    path: "/zones/vaudreuil-dorion",
    ogAlt: "Rénovation résidentielle à Vaudreuil-Dorion par Dilamco",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Zones desservies", url: SITE.url + "/zones" },
    { name: "Vaudreuil-Dorion", url: SITE.url + "/zones/vaudreuil-dorion" },
  ],
  service: {
    name: "Entrepreneur général à Vaudreuil-Dorion",
    description:
      "Rénovation résidentielle clé en main à Vaudreuil-Dorion et dans Vaudreuil-Soulanges : cadrage, permis municipal, coordination des corps de métier et exécution par un entrepreneur général licencié RBQ.",
    url: SITE.url + "/zones/vaudreuil-dorion",
    serviceType: "Rénovation résidentielle",
    areaServed: [
      "Vaudreuil-Dorion",
      "Dorion",
      "Harwood",
      "Cité-des-Jeunes",
      "Hudson",
      "Saint-Lazare",
      "Vaudreuil-Soulanges",
    ],
  },
  blocks: [
    {
      id: "hero",
      content: {
        type: "hero",
        variant: "zone",
        props: {
          eyebrow: "Entrepreneur général à",
          heading: "Vaudreuil-Dorion",
          description:
            "Agrandissement de maison, finition de sous-sol et cuisine à Vaudreuil-Dorion, par un entrepreneur général licencié.",
          actions: [
            {
              label: "Demander une soumission",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Voir nos réalisations",
              href: "/projets",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/home/home-hero-premium-kitchen-01.webp",
            alt: "Illustration : cuisine refaite dans une maison récente",
          },
          facts: [
            {
              label: "Notre base",
              value: "Pierrefonds-Roxboro, à trente minutes par l'autoroute 40",
            },
            {
              label: "Où demander le permis",
              value: "Division permis et inspections, 450 455-3371",
            },
            {
              label: "Type de maisons",
              value: "Des maisons de 2000 à 2020 et un vieux Dorion d'avant 1960",
            },
            {
              label: "Premier retour",
              value: "On revient vers vous en 24 à 48 heures ouvrables",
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
          heading: "Ce qu'il faut savoir avant de rénover à Vaudreuil-Dorion",
          rows: [
            {
              label: "Âge des quartiers",
              value:
                "Les quartiers récents datent de 2000 à 2020 et sortent avec des finis d'entrée de gamme.",
            },
            {
              label: "Particularité locale",
              value:
                "Beaucoup de maisons récentes ont été livrées avec un sous-sol jamais fini.",
            },
            {
              label: "Projets courants",
              value:
                "Finir un sous-sol, refaire une cuisine, ajouter une pièce ou un garage.",
            },
          ],
          image: {
            src: "/images/generated/spaces/space-sous-sol-rangement-01.webp",
            alt: "Illustration : sous-sol fini avec rangements dans une maison",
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
          heading: "Combien coûte agrandir à Vaudreuil-Dorion",
          intro:
            "Prix du marché du grand Montréal en 2026 et tarif du règlement 1709 de la Ville.",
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
              title: "Permis de Vaudreuil-Dorion",
              description: "3,50 $ par m² de plancher ajouté, au moins 200 $",
            },
            {
              title: "Exemple",
              description: "une rallonge de 60 m² paie 210 $ de permis",
            },
            {
              title: "Dépôt",
              description: "en ligne seulement, aucun permis remis sur place",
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
            alt: "Illustration : plans d'agrandissement sur une table",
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
          heading: "Nos services à Vaudreuil-Dorion",
          items: [
            {
              title: "Finition de sous-sol",
              href: "/services/renovation/sous-sol",
              description:
                "On termine le sous-sol brut livré par le promoteur du quartier",
              image: {
                src: "/images/generated/spaces/space-sous-sol-bibliotheque-bureau-01.webp",
                alt: "Illustration : sous-sol converti en bureau dans une maison",
              },
              footerCtaLabel: "Voir le service",
            },
            {
              title: "Rénovation de cuisine",
              href: "/services/renovation/cuisine",
              description:
                "On remplace les armoires d'origine d'une maison de 2008 et on revoit l'îlot",
              image: {
                src: "/images/generated/spaces/espaces-featured-cuisine-project-01.webp",
                alt: "Illustration : îlot central remplaçant la cuisine d'origine d'une maison récente",
              },
              footerCtaLabel: "Voir la cuisine",
            },
            {
              title: "Agrandissement de maison",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "On ajoute une pièce ou un garage, frais de permis compris dans le prix",
              image: {
                src: "/images/generated/renovation/renovation-extension-hero-01.webp",
                alt: "Illustration : agrandissement intégré à une maison",
              },
              footerCtaLabel: "Voir le service",
            },
          ],
        },
      },
    },
    {
      id: "realisations",
      content: {
        type: "grid",
        variant: "bento",
        props: {
          heading: "Des chantiers qu'on a livrés à Vaudreuil-Dorion et Hudson",
          tiles: [
            {
              kind: "image",
              href: "/chantiers/salle-de-bain-vaudreuil-dorion",
              span: "tall",
              image: {
                src: "/images/realisations/salle-de-bain-douche-coulissante-vaudreuil-dorion-01.webp",
                alt: "Douche à portes coulissantes vitrées dans une salle de bain de Vaudreuil-Dorion",
              },
              caption: "Salle de bain avec douche vitrée",
            },
            {
              kind: "image",
              href: "/chantiers/douche-hudson",
              span: "tall",
              image: {
                src: "/images/realisations/salle-de-bain-douche-pierre-claire-01.webp",
                alt: "Douche en carreaux effet pierre claire dans une maison de Hudson",
              },
              caption: "Douche effet pierre à Hudson",
            },
            {
              kind: "image",
              href: "/chantiers/bois-franc-vaudreuil-dorion",
              image: {
                src: "/images/realisations/plancher-bois-franc-neuf-01.webp",
                alt: "Plancher de bois franc posé dans une maison de Vaudreuil-Dorion",
              },
              caption: "Plancher de bois franc",
            },
            {
              kind: "image",
              href: "/chantiers/bois-franc-vaudreuil-dorion",
              image: {
                src: "/images/realisations/plancher-bois-franc-chambre-vaudreuil-dorion-01.webp",
                alt: "Même bois franc dans une deuxième pièce, avec plinthes blanches",
              },
              caption: "Bois franc, deuxième pièce",
            },
            {
              kind: "text",
              title: "Voir tous nos projets",
              description: "Nos chantiers sur la Rive-Sud, à Saint-Laurent et à Montréal.",
              href: "/projets",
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
          heading: "Villes voisines desservies",
          columns: "3",
          items: [
            {
              title: "Beaconsfield",
              href: "/zones/beaconsfield",
            },
            {
              title: "Kirkland",
              href: "/zones/kirkland",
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
          heading: "Questions fréquentes à Vaudreuil-Dorion",
          items: [
            {
              q: "Combien coûte agrandir une maison à Vaudreuil-Dorion ?",
              a: "Pour une rallonge d'un étage de 12 x 12 à 12 x 25 pi sur fondation, comptez de 125 000 $ à 200 000 $, selon les prix du marché montréalais de 2026. Ajouter un étage complet se calcule plutôt au pied carré. Le prix ferme est écrit après la visite.",
            },
            {
              q: "Comment obtient-on un permis à Vaudreuil-Dorion ?",
              a: "Par la Division permis et inspections. La Ville recommande la demande en ligne, qui affiche la liste des documents exigés. Aucun permis n'est remis sur place et la facture se paie avant la délivrance.",
            },
            {
              q: "Combien coûte un permis à Vaudreuil-Dorion ?",
              a: "Pour agrandir une maison, le règlement 1709 fixe 3,50 $ par m² de plancher ajouté, au minimum 200 $ : une rallonge de 60 m² coûte donc 210 $ de permis. Les autres travaux ont leur propre tarif. Le montant entre dans notre prix, et la Division permis et inspections répond au 450 455-3371.",
            },
            {
              q: "Les règles d'urbanisme changent-elles en ce moment ?",
              a: "Oui. Le plan et les règlements sont en révision, et le corridor Harwood a fait l'objet d'un programme mis à jour le 12 novembre 2025. Nous validons les règles au moment de votre projet.",
            },
            {
              q: "Pourquoi tant de sous-sols non finis dans les maisons d'ici ?",
              a: "Les quartiers bâtis entre 2000 et 2020 ont souvent été livrés sans sous-sol fini. La hauteur libre, la sortie de secours, le drainage et la séparation coupe-feu se vérifient avant de dessiner les pièces.",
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
          heading: "Un projet à Vaudreuil-Dorion ?",
          intro:
            "Envoyez-nous l'adresse et la liste des travaux que vous voulez faire.",
          city: "Vaudreuil-Dorion",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
