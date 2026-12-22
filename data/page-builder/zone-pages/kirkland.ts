// Page zone : Kirkland.
// Sources consultées le 2026-09-18 :
// - Ville de Kirkland, « Aménagement urbain et environnement » (service responsable des permis
//   de construction, certificats d'autorisation et inspections ; hôtel de ville, 17200 boul.
//   Hymus ; 514 694-4100 ; urbanisme@ville.kirkland.qc.ca) :
//   https://www.ville.kirkland.qc.ca/portrait-municipal/services-municipaux/amenagement-urbain
// - Ville de Kirkland, « Rénovations domiciliaires » (permis ou certificat requis pour la
//   plupart des rénovations intérieures et extérieures) :
//   https://www.ville.kirkland.qc.ca/services-aux-citoyens/permis-et-certificats/renovations-domiciliaires
// - Ville de Kirkland, « Faire une demande de permis » (portail Gestion des permis en ligne) :
//   https://www.ville.kirkland.qc.ca/services-aux-citoyens/permis-et-certificats/demande-de-permis
// - Ville de Kirkland, « Travaux d'excavation » (certificat distinct) :
//   https://www.ville.kirkland.qc.ca/services-aux-citoyens/permis-et-certificats/travaux-d-excavation
// - Ville de Kirkland, « Entrepreneurs » : https://www.ville.kirkland.qc.ca/services-aux-citoyens/permis-et-certificats/entrepreneurs
// - Wikipédia, « Kirkland (Québec) » (19 413 hab. en 2021, 9,6 km2, constituée en 1961,
//   reconstituée le 1er janvier 2006, ville coupée en deux par l'autoroute Transcanadienne,
//   parc industriel de part et d'autre de l'A-40, huit districts) :
//   https://fr.wikipedia.org/wiki/Kirkland_(Québec)
// Permis d'agrandissement (consulté le 2026-11-24) :
// - Règlement GEN-2026-51 sur les tarifs (en vigueur le 2025-12-05, version anglaise) :
//   extension, maison unifamiliale, 8 $/1 000 $ (min. 50 $) ; étude PIIA d'un agrandissement 400 $ :
//   https://www.ville.kirkland.qc.ca/client_file/upload/Avis%20publics%202025/GEN-2026-51_EN.pdf
// - Règlement PIIA-2022-55, art. 3(4) (façade avant modifiée ou superficie > 25 % de la moyenne
//   des bâtiments résidentiels à moins de 100 m) et art. 19 (avis du CCU à sa première réunion
//   après 60 jours) :
//   https://www.ville.kirkland.qc.ca/client_file/upload/document/PIIA-2022-55%20(FR)%20Version%20administrative.pdf
// - « Solariums / Agrandissement » : https://www.ville.kirkland.qc.ca/solarium---building-extension

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneKirklandPage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Entrepreneur en rénovation et agrandissement à Kirkland",
    description:
      "Entrepreneur en rénovation à Kirkland, licencié RBQ : agrandissement (rallonge, étage, solarium) avec permis déposés pour vous, cuisine et salle de bain.",
    path: "/zones/kirkland",
    ogAlt: "Rénovation résidentielle à Kirkland par Dilamco",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Zones desservies", url: SITE.url + "/zones" },
    { name: "Kirkland", url: SITE.url + "/zones/kirkland" },
  ],
  service: {
    name: "Entrepreneur général à Kirkland",
    description:
      "Rénovation résidentielle, agrandissement, cuisine, salle de bain et sous-sol à Kirkland, par un entrepreneur général licencié RBQ établi à Pierrefonds-Roxboro.",
    url: SITE.url + "/zones/kirkland",
    serviceType: "Rénovation résidentielle",
    areaServed: [
      "Kirkland",
      "Timberlea",
      "Boul. Hymus",
      "Boul. Saint-Charles",
      "Boul. Brunswick",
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
          heading: "Kirkland",
          description:
            "Agrandissement de maison et rénovation à Kirkland, par un entrepreneur général licencié basé à quinze minutes.",
          actions: [
            {
              label: "Soumission gratuite",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Voir l'agrandissement",
              href: "/services/renovation/agrandissement-de-maison",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-hero-01.webp",
            alt: "Illustration : agrandissement d'une maison unifamiliale",
          },
          facts: [
            { label: "Notre base", value: "Pierrefonds-Roxboro, à quinze minutes d'ici" },
            {
              label: "Où demander le permis",
              value: "Service de l'aménagement urbain, 17200 boul. Hymus",
            },
            {
              label: "Type de maisons",
              value: "Des unifamiliales détachées, bâties entre 1965 et 1985",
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
          heading: "Ce qu'on sait des maisons de Kirkland",
          rows: [
            {
              label: "Taille des terrains",
              value:
                "Les terrains sont larges, ce qui laisse souvent la place pour une rallonge de plain-pied.",
            },
            {
              label: "Particularité locale",
              value:
                "Creuser une nouvelle fondation demande un certificat d'excavation en plus du permis.",
            },
            {
              label: "Projets courants",
              value:
                "Rallonge sur le côté, ajout d'un étage, solarium, cuisine ouverte.",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-approach-01.webp",
            alt: "Illustration : planification d'un agrandissement sur un terrain",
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
          heading: "Combien coûte agrandir à Kirkland",
          intro:
            "Prix du marché du grand Montréal en 2026 et frais de la Ville de Kirkland.",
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
              title: "Permis de Kirkland",
              description: "8 $ par tranche de 1 000 $ de travaux, au moins 50 $",
            },
            {
              title: "Étude d'apparence",
              description: "400 $ si la façade avant change ou si l'ajout est grand",
            },
            {
              title: "Exemple",
              description: "pour 150 000 $ de travaux, le permis coûte 1 200 $",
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
      id: "preparation",
      content: {
        type: "cta",
        variant: "interactive-split",
        props: {
          view: "checklist",
          heading: "Préparez votre agrandissement à Kirkland",
          city: "Kirkland"
        }
      }
    },
    {
      id: "services",
      content: {
        type: "grid",
        variant: "image-cards-slider",
        props: {
          heading: "Nos services à Kirkland",
          items: [
            {
              title: "Agrandissement",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "On ajoute une rallonge sur le côté quand les marges de recul le permettent",
              image: {
                src: "/images/generated/services/service-renovation-project-02.webp",
                alt: "Illustration : chantier d'agrandissement",
              },
              footerCtaLabel: "Voir l'agrandissement",
            },
            {
              title: "Rénovation majeure",
              href: "/services/renovation",
              description:
                "On refait la toiture, les fenêtres, l'entrée électrique et les salles de bain",
              image: {
                src: "/images/generated/services/service-renovation-project-03.webp",
                alt: "Illustration : rénovation complète d'une maison",
              },
              footerCtaLabel: "Voir le service",
            },
            {
              title: "Salle de bain",
              href: "/services/renovation/salle-de-bain",
              description:
                "On refait la salle de bain d'origine et on ajoute une douche vitrée à l'étage",
              image: {
                src: "/images/realisations/salle-de-bain-marbre-meuble-lavabo-flottant-01.webp",
                alt: "Salle de bain en marbre avec meuble-lavabo flottant",
              },
              footerCtaLabel: "Voir la salle de bain",
            },
            {
              title: "Cuisine",
              href: "/services/renovation/cuisine",
              description:
                "On ouvre la cuisine sur le salon dans les maisons des années 1970",
              image: {
                src: "/images/realisations/cuisine-armoires-vitrees-dosseret-01.webp",
                alt: "Cuisine blanche avec portes vitrées et dosseret de céramique",
              },
              footerCtaLabel: "Voir la cuisine",
            },
            {
              title: "Toiture",
              href: "/services/renovation/toiture",
              description:
                "On refait le toit et l'isolation de l'entretoit des maisons des années 1970",
              image: {
                src: "/images/generated/renovation/renovation-toiture-hero-01.webp",
                alt: "Illustration : toiture neuve en bardeaux sur une maison",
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
          heading: "Aussi desservies près de Kirkland",
          columns: "2",
          items: [
            { title: "Beaconsfield", href: "/zones/beaconsfield" },
            { title: "Pointe-Claire", href: "/zones/pointe-claire" },
            {
              title: "Dollard-des-Ormeaux",
              href: "/zones/dollard-des-ormeaux",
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
          heading: "Questions fréquentes à Kirkland",
          items: [
            {
              q: "Puis-je faire examiner mon agrandissement à Kirkland sans plans ?",
              a: "Oui. Indiquez à Dilamco si vous envisagez un étage, un garage ou une rallonge et donnez la surface approximative. Un croquis, quelques photos et votre certificat de localisation, si vous l’avez, aident à étudier l’espace disponible. La Ville décide de la délivrance du permis.",
            },
            {
              q: "Où demande-t-on un permis de rénovation à Kirkland ?",
              a: "Au Service de l'aménagement urbain, 17200, boulevard Hymus, ou en ligne sur le portail de la Ville. Nous préparons le dossier, nous le déposons et nous répondons à l'inspecteur.",
            },
            {
              q: "Faut-il un certificat d'excavation pour agrandir à Kirkland ?",
              a: "Oui, dès que la rallonge repose sur une nouvelle fondation. La Ville traite l'excavation comme une demande à part. Les deux autorisations sont prévues à l'échéancier dès le départ.",
            },
            {
              q: "Mon terrain de Kirkland permet-il vraiment une rallonge ?",
              a: "Souvent, oui, parce que les terrains d'ici sont larges. Ce sont les marges de recul et la part du terrain occupée qui décident. Nous le vérifions avant que vous payiez des plans.",
            },
            {
              q: "Combien coûte de rénover une maison de Kirkland au complet ?",
              a: "Refaire la toiture, les fenêtres, l'entrée électrique et les salles de bain se compte en dizaines de milliers de dollars. Nos plus petits mandats partent vers 25 000 $.",
            },
            {
              q: "Combien coûte une salle de bain à Kirkland ?",
              a: "Une salle d'eau part de 10 000 $ et une salle de bain complète coûte de 15 000 $ à 35 000 $ avant taxes. L'écart vient surtout de la plomberie déplacée et de la céramique. Kirkland demande un permis ou un certificat pour la plupart des rénovations intérieures : nous le déposons sur le portail de la Ville.",
            },
            {
              q: "Combien coûte un permis d'agrandissement à Kirkland ?",
              a: "8 $ par tranche de 1 000 $ de travaux pour une maison unifamiliale, au moins 50 $. Si la rallonge change la façade avant ou rend la maison 25 % plus grande que la moyenne des maisons à moins de 100 m, le comité d'urbanisme doit en juger l'apparence : 400 $ d'étude, et un avis rendu seulement après 60 jours.",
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
          heading: "Un projet à Kirkland ? Parlons-en.",
          intro:
            "On vérifie d'abord ce que la Ville permet chez vous, puis on parle de prix.",
          city: "Kirkland",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
