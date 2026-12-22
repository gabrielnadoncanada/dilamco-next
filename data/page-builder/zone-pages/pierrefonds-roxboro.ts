// Page zone : Pierrefonds-Roxboro (arrondissement de Montréal).
// Sources consultées le 2026-09-18 :
// - Ville de Montréal, « Comptoir des permis – Pierrefonds-Roxboro » (13665, boul. de
//   Pierrefonds) : https://montreal.ca/lieux/comptoir-des-permis-pierrefonds-roxboro
// - Ville de Montréal, « Agrandissements et nouvelles constructions à Pierrefonds-Roxboro » :
//   https://montreal.ca/articles/agrandissements-et-nouvelles-constructions-pierrefonds-roxboro-108318
// - Ville de Montréal, « Crue printanière – Pierrefonds-Roxboro » (zones à risque, PPI,
//   sacs de sable) : https://montreal.ca/articles/crue-printaniere-pierrefonds-roxboro-4810
// - Banque d'information 311, « Pierrefonds-Roxboro – Construction, transformation ou
//   rénovation » : http://www1.ville.montreal.qc.ca/banque311/content/pierrefonds-roxboro-–-construction-transformation-ou-rénovation
// Salle de bain (ajout 2026-12-22) : prix de renovation-pages/salle-de-bain.ts ;
//   permis selon montreal.ca/demarches/renover-linterieur-dun-batiment (sans permis au
//   même endroit, permis si dimensions, division ou usage changent) ; clapet obligatoire
//   (règlement 11-010, cité dans blog-posts/sous-sol-inonde-pierrefonds.ts).
// Cuisine (ajout 2026-12-22) : prix de renovation-pages/cuisine.ts et de
//   blog-posts/cout-renovation-cuisine.ts ; permis selon la même page de la Ville
//   (armoires, comptoir, évier sans permis ; permis si structure ou division changent).
//   La photo vient d'un chantier de Montréal (case-pages), pas de Pierrefonds.
// - Wikipédia, « Pierrefonds-Roxboro » (70 382 hab. en 2021, 27 km², statut bilingue,
//   parcs-nature Bois-de-Liesse, Cap-Saint-Jacques, Anse-à-l'Orme) :
//   https://fr.wikipedia.org/wiki/Pierrefonds-Roxboro
// - Wikipédia, « Inondations printanières de 2017 au Québec » (débordements de la rivière
//   des Prairies dès le 6 mai 2017) :
//   https://fr.wikipedia.org/wiki/Inondations_printanières_de_2017_au_Québec
// - Les inondations au Québec (UQAM), fiche Pierrefonds-Roxboro :
//   https://inondations.uqam.ca/loc/pierrefonds-roxboro-arrondissement/
// Permis d'agrandissement (consulté le 2026-11-24) :
// - « Rénovations, agrandissements et nouvelles constructions » (PIIA exigé pour les
//   agrandissements ; rendez-vous, CCU, conseil dans certains cas, documents additionnels) :
//   https://montreal.ca/articles/renovations-agrandissements-et-nouvelles-constructions-pierrefonds-roxboro-108318
// - Règlement CA29 0152 sur les tarifs (exercice 2026) : étude PIIA d'un agrandissement 180 $ :
//   https://applicatif.ville.montreal.qc.ca/som-fr/pdf_avis/pdfav41191.pdf

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zonePierrefondsRoxboroPage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Rénovation salle de bain et sous-sol, Pierrefonds-Roxboro",
    description:
      "Salle de bain, cuisine, sous-sol, agrandissement et reconstruction après sinistre à Pierrefonds-Roxboro. Entrepreneur RBQ basé rue Larocque.",
    path: "/zones/pierrefonds-roxboro",
    ogAlt: "Rénovation résidentielle à Pierrefonds-Roxboro par Dilamco",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Zones desservies", url: SITE.url + "/zones" },
    {
      name: "Pierrefonds-Roxboro",
      url: SITE.url + "/zones/pierrefonds-roxboro",
    },
  ],
  service: {
    name: "Entrepreneur général à Pierrefonds-Roxboro",
    description:
      "Rénovation résidentielle, aménagement de sous-sol, agrandissement et reconstruction après sinistre à Pierrefonds-Roxboro, par un entrepreneur général licencié RBQ établi dans l'arrondissement.",
    url: SITE.url + "/zones/pierrefonds-roxboro",
    serviceType: "Rénovation résidentielle",
    areaServed: [
      "Pierrefonds-Roxboro",
      "Pierrefonds",
      "Roxboro",
      "Cap-Saint-Jacques",
      "Bois-de-Liesse",
      "Cloverdale",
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
          heading: "Pierrefonds-Roxboro",
          description:
            "Entrepreneur général licencié RBQ depuis 2004, établi rue Larocque à Pierrefonds : rénovation, sous-sol et reconstruction après dégât d'eau dans l'Ouest-de-l'Île.",
          actions: [
            {
              label: "Soumission gratuite",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Voir le sous-sol",
              href: "/services/renovation/sous-sol",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/services/service-renovation-hero-01.webp",
            alt: "Illustration : rénovation résidentielle par un entrepreneur général",
          },
          facts: [
            {
              label: "Notre base",
              value: "18625, rue Larocque, Pierrefonds-Roxboro",
            },
            {
              label: "Licence RBQ",
              value: "8306-0806-27, entrepreneur général 1.2 et 1.3",
            },
            {
              label: "Où demander le permis",
              value: "Comptoir des permis, 13665, boul. de Pierrefonds",
            },
            {
              label: "Type de maisons",
              value: "Des bungalows et des cottages bâtis entre 1950 et 1980",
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
          heading: "Ce qu'il faut savoir avant de rénover ici",
          rows: [
            {
              label: "Risque local",
              value:
                "La rivière des Prairies a débordé en 2017 et en 2019, et les sous-sols riverains ont écopé.",
            },
            {
              label: "Particularité locale",
              value:
                "Beaucoup de split-levels reposent sur une dalle qui n'a jamais été isolée.",
            },
            {
              label: "Ce que la Ville vérifie",
              value:
                "Pour un agrandissement, l'arrondissement valide les marges et la position du bâtiment sur le terrain.",
            },
            {
              label: "Projets courants",
              value:
                "Reprendre un sous-sol, rebâtir après un dégât d'eau, ouvrir le mur central d'un bungalow.",
            },
          ],
          image: {
            src: "/images/generated/spaces/space-sous-sol-hero-01.webp",
            alt: "Illustration : sous-sol fini dans un bungalow",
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
          heading: "Rénover une salle de bain à Pierrefonds-Roxboro",
          intro:
            "Nos prix publiés, avant taxes, et la règle de l'arrondissement sur le permis.",
          items: [
            {
              title: "Salle d'eau",
              description: "à partir de 10 000 $, toilette et lavabo refaits",
            },
            {
              title: "Salle de bain complète",
              description: "de 15 000 $ à 35 000 $, selon la plomberie et la céramique",
            },
            {
              title: "Douche de plain-pied",
              description: "près de 35 000 $, plancher abaissé entre les poutres",
            },
            {
              title: "Permis",
              description: "aucun pour remplacer au même endroit, un si la pièce change de taille",
            },
            {
              title: "Au sous-sol",
              description: "un clapet antiretour est exigé sur chaque appareil de plomberie",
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
            src: "/images/realisations/salle-de-bain-douche-italienne-verre-01.webp",
            alt: "Douche à l'italienne avec paroi de verre, chantier Dilamco",
          },
        },
      },
    },
    {
      id: "cuisine",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Rénover une cuisine à Pierrefonds-Roxboro",
          intro:
            "Nos prix publiés pour une cuisine, avant taxes et sans les électroménagers.",
          items: [
            {
              title: "Rafraîchissement",
              description: "à partir de 20 000 $, comptoir et dosseret neufs, armoires conservées",
            },
            {
              title: "Cuisine complète",
              description: "de 25 000 $ à 50 000 $, plomberie, électricité et armoires comprises",
            },
            {
              title: "Cuisine ouverte sur le salon",
              description: "au-delà de 50 000 $, avec une poutre calculée par un ingénieur",
            },
            {
              title: "Permis de cuisine",
              description: "aucun pour changer comptoir, évier ou armoires, un si on retire un mur",
            },
          ],
          actions: [
            {
              label: "Estimer ma cuisine",
              href: "/blogue/cout-renovation-cuisine",
              variant: "primary",
            },
            {
              label: "Voir la cuisine",
              href: "/services/renovation/cuisine",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/realisations/cuisine-shaker-en-u-dosseret-metro-01.webp",
            alt: "Cuisine en U blanche avec dosseret métro, chantier Dilamco à Montréal",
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
          heading: "Nos services à Pierrefonds-Roxboro",
          items: [
            {
              title: "Salle de bain",
              href: "/services/renovation/salle-de-bain",
              description:
                "On refait la salle de bain du bungalow, ou on en ajoute une au sous-sol",
              image: {
                src: "/images/realisations/salle-de-bain-douche-pierre-claire-01.webp",
                alt: "Douche en pierre claire avec paroi vitrée",
              },
              footerCtaLabel: "Voir la salle de bain",
            },
            {
              title: "Sous-sol",
              href: "/services/renovation/sous-sol",
              description:
                "On valide le clapet et la pompe avant d'isoler, parce que le secteur est riverain",
              image: {
                src: "/images/generated/spaces/space-sous-sol-salle-jeux-01.webp",
                alt: "Illustration : sous-sol aménagé en salle de jeux",
              },
              footerCtaLabel: "Voir le sous-sol",
            },
            {
              title: "Après sinistre",
              href: "/services/renovation/apres-sinistre",
              description:
                "On rebâtit après un refoulement ou une crue, avec un dossier pour l'assureur",
              image: {
                src: "/images/generated/services/service-renovation-project-02.webp",
                alt: "Illustration : chantier de reconstruction après un dégât d'eau",
              },
              footerCtaLabel: "Voir le service",
            },
            {
              title: "Sous-sol inondé",
              href: "/blogue/sous-sol-inonde-pierrefonds",
              description:
                "Zone inondable, clapet, permis : ce qu'il faut savoir avant de rebâtir près de la rivière",
              image: {
                src: "/images/generated/spaces/space-sous-sol-hero-01.webp",
                alt: "Illustration : sous-sol remis à neuf après un dégât d'eau",
              },
              footerCtaLabel: "Lire le guide",
            },
            {
              title: "Cuisine",
              href: "/services/renovation/cuisine",
              description:
                "On calcule la poutre avant d'ouvrir le mur central d'un bungalow",
              image: {
                src: "/images/realisations/cuisine-aire-ouverte-ilot-colonnes-01.webp",
                alt: "Cuisine ouverte avec îlot en quartz et évier",
              },
              footerCtaLabel: "Voir la cuisine",
            },
            {
              title: "Toiture",
              href: "/services/renovation/toiture",
              description:
                "On refait le toit des bungalows et des cottages, de l'entretoit aux gouttières",
              image: {
                src: "/images/generated/renovation/renovation-toiture-hero-01.webp",
                alt: "Illustration : bungalow avec une toiture neuve en bardeaux",
              },
              footerCtaLabel: "Voir la toiture",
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
          heading: "Aussi desservies près de Pierrefonds-Roxboro",
          columns: "2",
          items: [
            {
              title: "Dollard-des-Ormeaux",
              href: "/zones/dollard-des-ormeaux",
            },
            {
              title: "Île-Bizard–Sainte-Geneviève",
              href: "/zones/ile-bizard-sainte-genevieve",
            },
            { title: "Kirkland", href: "/zones/kirkland" },
            { title: "Laval", href: "/zones/laval" },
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
          heading: "Questions fréquentes à Pierrefonds-Roxboro",
          items: [
            {
              q: "Combien coûte une salle de bain à Pierrefonds-Roxboro ?",
              a: "Avec douche, bain et vanité, une salle de bain refaite au complet se chiffre de 15 000 $ à 35 000 $ avant taxes. Pour une simple salle d'eau, prévoyez au moins 10 000 $, et près de 35 000 $ pour une douche de plain-pied. Déplacer la plomberie fait monter le total.",
            },
            {
              q: "Combien coûte une rénovation de cuisine à Pierrefonds-Roxboro ?",
              a: "Une cuisine refaite au complet coûte de 25 000 $ à 50 000 $ avant taxes, électroménagers exclus. Deux de nos soumissions, sur la Rive-Nord, s'élevaient à 29 250 $ et à 49 225 $. C'est le plancher neuf qui creusait le plus l'écart.",
            },
            {
              q: "Peut-on ouvrir la cuisine d'un bungalow de Pierrefonds sur le salon ?",
              a: "Souvent oui. Si le mur central porte une charge, un ingénieur calcule la poutre et ses appuis, et son plan accompagne la demande de permis. Prévoyez alors plus de 50 000 $ avant taxes.",
            },
            {
              q: "Où obtient-on un permis de rénovation à Pierrefonds-Roxboro ?",
              a: "Au comptoir des permis de l'arrondissement, 13665, boulevard de Pierrefonds. Les plans partent par courriel et la signature se prend sur rendez-vous. Nous montons le dossier et nous suivons son avancement.",
            },
            {
              q: "Mon sous-sol de Roxboro a été inondé, que vérifiez-vous d'abord ?",
              a: "Le drain, le clapet antiretour, la pompe et l'état de la dalle, avant toute isolation. Après les crues de 2017 et de 2019, nous posons des matériaux qui supportent une remontée d'eau.",
            },
            {
              q: "Combien coûte refaire un sous-sol inondé à Pierrefonds ?",
              a: "Après la crue de juin 2026, nos soumissions allaient de 35 000 $ à 85 000 $ avant taxes pour 350 à 1 100 pi². Une fournaise à remplacer ou une salle de bain ajoutée peut porter le total au-delà de 100 000 $.",
            },
            {
              q: "Combien de temps dure un chantier de sous-sol dans l'arrondissement ?",
              a: "Quelques semaines pour une pièce simple, plus longtemps s'il faut corriger le drainage avant de refermer les murs. La date de début et la date de fin sont écrites au contrat.",
            },
            {
              q: "Combien coûte l'aménagement d'un sous-sol de bungalow ici ?",
              a: "Un mandat démarre autour de 25 000 $, et ajouter une salle d'eau fait monter le total. Ce qu'on trouve sous la dalle décide du reste. La visite et l'estimation sont gratuites.",
            },
            {
              q: "Un agrandissement passe-t-il devant un comité à Pierrefonds-Roxboro ?",
              a: "Oui. L'arrondissement fait juger l'apparence de tout agrandissement : l'étude coûte 180 $, puis le comité consultatif d'urbanisme donne son avis, et parfois le conseil d'arrondissement. Le permis suit, avec des documents additionnels. Nous rencontrons l'urbanisme avant de faire dessiner les plans.",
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
          heading: "Un projet à Pierrefonds-Roxboro ?",
          intro:
            "Notre bureau est à dix minutes de chez vous et la visite ne coûte rien.",
          city: "Pierrefonds-Roxboro",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
