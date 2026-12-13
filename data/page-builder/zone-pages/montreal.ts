// Sources locales (consultées le 2026-12-13) :
// - Ville de Montréal, « Rénovations intérieures » : le permis se demande au
//   comptoir des permis de l'arrondissement où ont lieu les travaux; un permis
//   d'occupation du domaine public est requis pour un conteneur dans la rue :
//   https://montreal.ca/sujets/renovations-interieures
// - Ville de Montréal, « Remplacer des portes et des fenêtres par des modèles de
//   mêmes dimensions » : permis exigé dans certains arrondissements (Ville-Marie,
//   Outremont), généralement pas dans d'autres (Rosemont–La Petite-Patrie,
//   Saint-Laurent); dans un secteur patrimonial, les éléments remplacés gardent
//   la forme et l'apparence d'origine; un PIIA peut s'ajouter :
//   https://montreal.ca/demarches/remplacer-des-portes-et-des-fenetres-par-des-modeles-de-memes-dimensions
// - Ville de Montréal, « Construire ou remplacer un escalier extérieur » :
//   permis requis pour remplacer, pas pour réparer une marche; délais indicatifs
//   de 2 à 4 semaines à l'identique, 8 à 10 semaines avec modifications :
//   https://montreal.ca/demarches/construire-ou-remplacer-un-escalier-exterieur
// - Wikipédia, « Architecture à Montréal » : plex nés à la fin du XIXe siècle,
//   logements étroits et profonds sur deux ou trois étages, collés les uns aux
//   autres, escalier extérieur au-dessus du petit espace vert en façade :
//   https://fr.wikipedia.org/wiki/Architecture_%C3%A0_Montr%C3%A9al
// - Projets publiés : /projets/cuisine/cuisine-sur-mesure-montreal et
//   /projets/cuisine/cuisine-sur-mesure-plateau-mont-royal.
// - Licence RBQ 8306-0806-27 (registre RBQ).

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneMontrealPage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Entrepreneur général à Montréal — rénovation de plex",
    description:
      "Entrepreneur général RBQ à Montréal : rénovation de duplex et de triplex, permis de chaque arrondissement, secteurs patrimoniaux, un seul responsable.",
    path: "/zones/montreal",
    ogAlt: "Rénovation d'un plex montréalais par Dilamco",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Zones desservies", url: SITE.url + "/zones" },
    { name: "Montréal", url: SITE.url + "/zones/montreal" },
  ],
  service: {
    name: "Entrepreneur général à Montréal",
    description:
      "Rénovation résidentielle à Montréal : duplex et triplex, cuisines et salles de bain de logements, portes et fenêtres en secteur patrimonial, permis d'arrondissement et coordination des corps de métier.",
    url: SITE.url + "/zones/montreal",
    serviceType: "Rénovation résidentielle",
    areaServed: [
      "Montréal",
      "Le Plateau-Mont-Royal",
      "Rosemont–La Petite-Patrie",
      "Villeray–Saint-Michel–Parc-Extension",
      "Ahuntsic-Cartierville",
      "Côte-des-Neiges–Notre-Dame-de-Grâce",
      "Verdun",
      "Le Sud-Ouest",
      "Outremont",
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
          heading: "Montréal",
          description:
            "Rénovation de duplex, de triplex et de logements à Montréal, par un entrepreneur général licencié dont la base est dans l'arrondissement de Pierrefonds-Roxboro.",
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
            src: "/images/generated/renovation/renovation-cuisine-hero-01.webp",
            alt: "Cuisine refaite dans un logement de plex à Montréal",
          },
          facts: [
            {
              label: "Notre base",
              value: "Pierrefonds-Roxboro, un arrondissement de Montréal",
            },
            {
              label: "Où demander le permis",
              value: "Au comptoir des permis de votre arrondissement",
            },
            {
              label: "Type de maisons",
              value: "Des duplex et des triplex à escalier extérieur",
            },
            {
              label: "Premier retour",
              value: "On vous rappelle en 24 à 48 heures ouvrables",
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
          heading: "Rénover un plex montréalais, en bref",
          rows: [
            {
              label: "Comment le bâtiment est fait",
              value:
                "Des logements étroits et profonds, empilés sur deux ou trois étages et collés au voisin.",
            },
            {
              label: "Ce qui change d'un quartier à l'autre",
              value:
                "Chaque arrondissement a ses propres règles : un même remplacement de fenêtres demande un permis à Outremont et souvent aucun à Rosemont.",
            },
            {
              label: "En secteur patrimonial",
              value:
                "Les portes et fenêtres remplacées doivent garder la forme et l'apparence de celles d'origine.",
            },
            {
              label: "Dans la rue",
              value:
                "Le conteneur posé devant chez vous demande un permis d'occupation du domaine public.",
            },
          ],
          image: {
            src: "/images/generated/spaces/space-bath-project-03.webp",
            alt: "Salle de bain refaite à l'étage d'un triplex",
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
          heading: "Nos services à Montréal",
          items: [
            {
              title: "Cuisine",
              href: "/services/renovation/cuisine",
              description:
                "On ouvre la cuisine fermée d'un logement de plex sans toucher au voisin",
              image: {
                src: "/images/generated/spaces/space-cuisine-project-01.webp",
                alt: "Cuisine ouverte dans un duplex de Rosemont",
              },
              footerCtaLabel: "Voir la cuisine",
            },
            {
              title: "Salle de bain",
              href: "/services/renovation/salle-de-bain",
              description:
                "On coordonne plombier et électricien pour la salle de bain d'un logement à l'étage",
              image: {
                src: "/images/generated/spaces/space-bath-project-02.webp",
                alt: "Salle de bain refaite dans un triplex du Plateau",
              },
              footerCtaLabel: "Voir la salle de bain",
            },
            {
              title: "Portes et fenêtres",
              href: "/services/renovation/portes-et-fenetres",
              description:
                "On vérifie les règles de votre arrondissement avant de commander une fenêtre",
              image: {
                src: "/images/generated/renovation/renovation-portes-fenetres-hero-01.webp",
                alt: "Fenêtres remplacées sur la façade d'un plex montréalais",
              },
              footerCtaLabel: "Voir les portes et fenêtres",
            },
          ],
        },
      },
    },
    {
      id: "projets-locaux",
      content: {
        type: "grid",
        variant: "link-cards-compact",
        props: {
          heading: "Nos projets à Montréal",
          columns: "2",
          items: [
            {
              title: "Cuisine sur mesure, Montréal",
              href: "/projets/cuisine/cuisine-sur-mesure-montreal",
              ctaLabel: "Voir le projet",
            },
            {
              title: "Cuisine sur mesure, Plateau-Mont-Royal",
              href: "/projets/cuisine/cuisine-sur-mesure-plateau-mont-royal",
              ctaLabel: "Voir le projet",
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
          heading: "Aussi desservies autour de Montréal",
          columns: "2",
          items: [
            {
              title: "Saint-Laurent",
              href: "/zones/saint-laurent",
            },
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
            },
            {
              title: "Laval",
              href: "/zones/laval",
            },
            {
              title: "Rive-Sud",
              href: "/zones/rive-sud",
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
          heading: "Questions fréquentes à Montréal",
          items: [
            {
              q: "Où se demande un permis de rénovation à Montréal ?",
              a: "Au comptoir des permis de l'arrondissement où se trouve le bâtiment. Les règles ne sont pas les mêmes au Plateau, à Rosemont ou à Verdun. Nous montons le dossier pour votre arrondissement et nous le suivons.",
            },
            {
              q: "Faut-il un permis pour remplacer mes fenêtres ?",
              a: "Ça dépend de l'arrondissement. Certains l'exigent même pour des fenêtres de mêmes dimensions, d'autres non. Dans un secteur patrimonial, la forme et l'apparence d'origine sont exigées et un PIIA peut s'ajouter au délai.",
            },
            {
              q: "Peut-on rénover un logement pendant que les autres sont habités ?",
              a: "Oui. On planifie les coupures d'eau et d'électricité avec les autres logements, et on protège l'escalier et les aires communes pendant le chantier.",
            },
            {
              q: "Combien de temps prend le permis pour un escalier extérieur ?",
              a: "La Ville indique environ 2 à 4 semaines pour un remplacement à l'identique et 8 à 10 semaines s'il y a des modifications. Réparer une seule marche ne demande pas de permis.",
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
          heading: "Un logement de plex à rénover à Montréal ?",
          intro:
            "Donnez-nous l'adresse, l'arrondissement et l'étage. On vient voir.",
          city: "Montréal",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
