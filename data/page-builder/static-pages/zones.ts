// Page hub : zones desservies.
// Territoire et base d'affaires confirmés au registre RBQ et à la fiche d'entreprise
// (18625, rue Larocque, Pierrefonds-Roxboro, QC H9K 1P1).
// Licence RBQ 8306-0806-27 : valide, sans restriction, délivrée le 2004-09-07,
// catégories entrepreneur général 1.2 et 1.3. Registre consulté le 2026-09-18 :
// https://www.pes.rbq.gouv.qc.ca/RegistreLicences/FicheDetenteur/8306080627

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const page: PageTemplateData = {
  template: "default",
  metadata: {
    title: "Zones desservies, ville par ville",
    description:
      "Entrepreneur général basé à Pierrefonds-Roxboro : Ouest-de-l'Île, Montréal, Laval, Vaudreuil-Soulanges et Rive-Sud sur demande. Voir les zones desservies.",
    path: "/zones",
    ogAlt: "Zones desservies par Dilamco, entrepreneur général",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Zones desservies", url: SITE.url + "/zones" },
  ],
  service: {
    name: "Entrepreneur général — zones desservies",
    description:
      "Rénovation résidentielle et commerciale par un entrepreneur général licencié RBQ basé à Pierrefonds-Roxboro, actif dans l'Ouest-de-l'Île, à Montréal, à Laval et dans Vaudreuil-Soulanges.",
    url: SITE.url + "/zones",
    serviceType: "Rénovation résidentielle",
    areaServed: [
      "Ouest-de-l'Île",
      "Montréal",
      "Laval",
      "Vaudreuil-Soulanges",
      "Rive-Sud",
    ],
  },
  blocks: [
    {
      id: "hero",
      frame: { divider: "bottom" },
      content: {
        type: "hero",
        variant: "centered",
        props: {
          image: {
            src: "/images/realisations/showroom-dorval-cuisine-exposition-01.webp",
            alt: "Cuisine d'exposition dans notre salle de montre de Dorval",
          },
          caption: "Salle de montre à Dorval",
          badges: ["Ouest-de-l'Île", "Montréal", "Laval"],
          heading: "Quatorze secteurs desservis, ville par ville",
          description:
            "Notre bureau est à Pierrefonds-Roxboro, rue Larocque. Nous rénovons dans l'Ouest-de-l'Île, à Montréal, à Laval, dans Vaudreuil-Soulanges et sur la Rive-Sud.",
          actions: [
            {
              label: "Demander une soumission",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Voir nos services",
              href: "/services/renovation",
              variant: "ghost",
            },
          ],
        },
      },
    },
    {
      id: "zones",
      content: {
        type: "grid",
        variant: "link-cards-compact",
        props: {
          heading: "Les zones que nous desservons",
          columns: "3",
          items: [
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
              description: "Notre siège social, au 18625, rue Larocque",
            },
            {
              title: "Dollard-des-Ormeaux",
              href: "/zones/dollard-des-ormeaux",
              description: "Nouveau zonage depuis 2025",
            },
            {
              title: "Kirkland",
              href: "/zones/kirkland",
              description: "Grands terrains, place pour agrandir",
            },
            {
              title: "Pointe-Claire",
              href: "/zones/pointe-claire",
              description: "Le Village ancien passe devant un comité",
            },
            {
              title: "Beaconsfield",
              href: "/zones/beaconsfield",
              description: "Abattre un arbre demande un permis",
            },
            {
              title: "Dorval",
              href: "/zones/dorval",
              description: "Bungalows entre le lac et l'autoroute",
            },
            {
              title: "L'Île-Bizard–Sainte-Geneviève",
              href: "/zones/ile-bizard-sainte-genevieve",
              description: "Zones inondables à vérifier avant tout",
            },
            {
              title: "Ahuntsic-Cartierville",
              href: "/zones/ahuntsic-cartierville",
              description: "Jumelés, duplex et rues ombragées au nord de l'île",
            },
            {
              title: "Saint-Laurent",
              href: "/zones/saint-laurent",
              description: "Plex d'après-guerre et condos récents",
            },
            {
              title: "Laval",
              href: "/zones/laval",
              description: "Bungalows des années 1960 à reprendre",
            },
            {
              title: "Vaudreuil-Dorion",
              href: "/zones/vaudreuil-dorion",
              description: "Beaucoup de sous-sols à finir",
            },
            {
              title: "Saint-Lazare",
              href: "/zones/saint-lazare",
              description: "Terrains boisés : certificat d'abattage à prévoir",
            },
            {
              title: "Rive-Sud",
              href: "/zones/rive-sud",
              description: "Projets d'envergure seulement",
            },
            {
              title: "Montréal",
              href: "/zones/montreal",
              description: "Un permis différent par arrondissement",
            },
          ],
        },
      },
    },
    {
      id: "territoire",
      content: {
        type: "split",
        variant: "fact-sheet",
        props: {
          heading: "Notre territoire, en bref",
          rows: [
            {
              label: "Notre adresse",
              value: "18625, rue Larocque, Pierrefonds-Roxboro.",
            },
            {
              label: "Temps de route",
              value:
                "De dix minutes sur l'île Bizard à une heure à Châteauguay.",
            },
            {
              label: "Premier retour",
              value:
                "Nous répondons en 24 à 48 heures ouvrables, et la visite est gratuite.",
            },
            {
              label: "Frais de déplacement",
              value:
                "Ils sont chiffrés dans la soumission, jamais ajoutés en cours de chantier.",
            },
          ],
          image: {
            src: "/images/generated/services/service-renovation-hero-01.webp",
            alt: "Chantier de rénovation suivi depuis notre base de Pierrefonds-Roxboro",
          },
        },
      },
    },
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-split-actions",
        props: {
          heading: "Dites-nous où est votre projet",
          intro:
            "Donnez-nous la ville, le type de travaux et l'échéance. On fixe la visite.",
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
        },
      },
    },
  ],
};
