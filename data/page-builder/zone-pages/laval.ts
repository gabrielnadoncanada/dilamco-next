// Sources locales (consultées le 2026-09-18) :
// - Ville de Laval, « Permis de rénovation ou de réparation résidentielle
//   intérieure » et « ... extérieure » (permis distincts, demande en ligne, suivi
//   dans Mon dossier, permis transmis par courriel) :
//   https://www.laval.ca/reglements-permis/trouver-mon-permis/renovation-residentielle-interieure/
//   https://www.laval.ca/reglements-permis/trouver-mon-permis/renovation-residentielle-exterieure/
// - Ville de Laval, Service de l'urbanisme, 1333, boulevard Chomedey,
//   rez-de-chaussée, Laval (Québec) H7V 3Z4 — sur rendez-vous ; formulaire
//   « Construction amélioration (PA) / PIIA » :
//   https://www.laval.ca/wp-content/uploads/2025/02/formulaire-construction-amelioration-2.pdf
// - Ville de Laval, « Zones inondables (plaines inondables) » — délimitation
//   établie par les cotes de crue inscrites au règlement de zonage, à partir
//   d'une étude de 2014 approuvée par le gouvernement du Québec :
//   https://www.laval.ca/Pages/Fr/Citoyens/zones-inondables.aspx
// - Bilan des inondations de 2017 à Laval (rues touchées à Laval-Ouest,
//   Fabreville et Sainte-Dorothée, dont le chemin du Bord-de-l'eau) :
//   https://www.ccilaval.qc.ca/wp-content/uploads/2017/05/bilan-m%C3%A9dias.pdf
// - Portrait du parc immobilier lavallois par secteur (Chomedey et
//   Laval-des-Rapides développés surtout dans les années 1960-1970, forte
//   proportion de bungalows sur fondations en blocs de béton ; Sainte-Dorothée et
//   Fabreville, mélange 1970-1980 et développements récents ; Duvernay-Vimont,
//   vague de construction 1980-1990 ; vermiculite dans les combles de cette
//   génération) : https://www.inspection-batimex.ca/inspection-batiment-laval
// - Licence RBQ 8306-0806-27 (registre RBQ, consulté 2026-09-18).
// Agrandissement (consulté le 2026-12-20) :
// - Formulaire « Construction amélioration (PA) / PIIA » de la Ville de Laval,
//   section « Agrandissement du bâtiment » : agrandissement au sol, garage attaché,
//   véranda, solarium, abri d'auto attaché, ajout d'un étage ; question « Est-ce que
//   vos travaux sont assujettis à une demande d'approbation PIIA ? » ; « Une demande
//   incomplète sera refusée » ; procuration à joindre si un tiers dépose ; dépôt en
//   ligne ou au Service de l'urbanisme, 1333, boul. Chomedey. Aucun tarif dans le
//   formulaire (renvoi aux pages de la Ville) :
//   https://www.laval.ca/wp-content/uploads/2025/02/formulaire-construction-amelioration-2.pdf
// - Prix du marché 2026 : mêmes fourchettes et mêmes sources que la page
//   renovation-pages/agrandissement-de-maison.ts.
// Salle de bain (consulté le 2026-12-30) :
// - Prix : mêmes fourchettes que renovation-pages/salle-de-bain.ts.
// - Permis : page « rénovation résidentielle intérieure » de la Ville de Laval
//   (citée plus haut) : aucun permis pour rénover une salle de bain existante,
//   permis requis pour en ajouter une ou changer les dimensions des pièces.

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneLavalPage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Agrandissement de maison et rénovation à Laval",
    description:
      "Agrandissement de maison à Laval : rallonge, garage, solarium ou étage, permis déposé pour vous de Duvernay à Fabreville. Salle de bain et sous-sol aussi.",
    path: "/zones/laval",
    ogAlt: "Rénovation résidentielle à Laval par Dilamco",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Zones desservies", url: SITE.url + "/zones" },
    { name: "Laval", url: SITE.url + "/zones/laval" },
  ],
  service: {
    name: "Entrepreneur général à Laval",
    description:
      "Agrandissement de maison et rénovation résidentielle clé en main à Laval : cadrage, permis du Service de l'urbanisme, coordination des corps de métier et exécution par un entrepreneur général licencié RBQ.",
    url: SITE.url + "/zones/laval",
    serviceType: "Rénovation résidentielle",
    areaServed: [
      "Laval",
      "Chomedey",
      "Sainte-Dorothée",
      "Laval-Ouest",
      "Fabreville",
      "Vimont",
      "Sainte-Rose",
      "Laval-des-Rapides",
      "Duvernay",
    ],
  },
  blocks: [
    {
      id: "hero",
      content: {
        type: "hero",
        variant: "zone",
        props: {
          eyebrow: "Agrandissement et rénovation à",
          heading: "Laval",
          description:
            "Agrandissement de maison, salle de bain, sous-sol et cuisine à Laval, de Duvernay à Fabreville, par un entrepreneur général licencié.",
          actions: [
            {
              label: "Demander une soumission",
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
            src: "/images/generated/renovation/renovation-cuisine-hero-01.webp",
            alt: "Illustration : cuisine rénovée dans un bungalow",
          },
          facts: [
            {
              label: "Notre base",
              value: "Pierrefonds-Roxboro, à vingt-cinq minutes par l'autoroute 13",
            },
            {
              label: "Où demander le permis",
              value: "Service de l'urbanisme, 1333, boulevard Chomedey",
            },
            {
              label: "Type de maisons",
              value: "Des bungalows de 1960-1970, sur fondations de blocs",
            },
            {
              label: "Premier retour",
              value: "Un retour d'appel en 24 à 48 heures ouvrables",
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
          heading: "Ce qu'on sait des maisons de Laval",
          rows: [
            {
              label: "Âge des quartiers",
              value:
                "Chomedey et Laval-des-Rapides datent surtout de 1960-1970, Duvernay et Vimont de 1980-1990.",
            },
            {
              label: "Risque local",
              value:
                "La rivière a inondé des rues de Laval-Ouest, de Fabreville et de Sainte-Dorothée en 2017.",
            },
            {
              label: "Projets courants",
              value:
                "Ajouter une rallonge ou un étage, finir un sous-sol, ouvrir une cuisine fermée.",
            },
          ],
          image: {
            src: "/images/generated/spaces/space-sous-sol-salle-jeux-01.webp",
            alt: "Illustration : sous-sol aménagé en salle de jeux dans une maison",
          },
        },
      },
    },
    {
      id: "agrandissement",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Agrandir une maison à Laval",
          intro:
            "Prix du marché du grand Montréal en 2026 et ce que demande le formulaire de permis de Laval.",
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
              title: "Travaux visés",
              description: "rallonge au sol, garage attaché, véranda, solarium ou étage",
            },
            {
              title: "Étude d'apparence",
              description: "certains travaux passent aussi par un PIIA, on le vérifie",
            },
            {
              title: "Dépôt de la demande",
              description: "on la dépose complète, avec votre procuration",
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
            alt: "Illustration : planification d'une rallonge sur un terrain",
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
          heading: "Rénovation de salle de bain à Laval",
          intro:
            "Nos prix publiés, avant taxes, et la règle de permis de la Ville.",
          items: [
            {
              title: "Salle d'eau",
              description: "à partir de 10 000 $, toilette et lavabo, sans douche",
            },
            {
              title: "Salle de bain complète",
              description: "de 15 000 $ à 35 000 $, plomberie, membrane, céramique et vanité comprises",
            },
            {
              title: "Douche de plain-pied",
              description: "près de 35 000 $, plancher abaissé et verre sur mesure",
            },
            {
              title: "Permis à Laval",
              description: "aucun pour refaire une salle de bain existante, un pour en ajouter une",
            },
          ],
          actions: [
            {
              label: "Estimer ma salle de bain",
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
            alt: "Douche de plain-pied avec paroi de verre, chantier Dilamco sur la Rive-Sud",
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
          heading: "Nos services à Laval",
          items: [
            {
              title: "Agrandissement de maison",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "On ajoute une rallonge ou un étage à un bungalow de Chomedey ou de Duvernay",
              image: {
                src: "/images/generated/renovation/renovation-extension-hero-01.webp",
                alt: "Illustration : agrandissement d'un bungalow",
              },
              footerCtaLabel: "Voir l'agrandissement",
            },
            {
              title: "Aménagement de sous-sol",
              href: "/services/renovation/sous-sol",
              description:
                "On aménage une salle familiale et une chambre sous un bungalow de Vimont",
              image: {
                src: "/images/generated/spaces/space-sous-sol-bar-01.webp",
                alt: "Illustration : sous-sol aménagé avec coin bar dans une maison",
              },
              footerCtaLabel: "Voir le service",
            },
            {
              title: "Rénovation de cuisine",
              href: "/services/renovation/cuisine",
              description:
                "On abat le mur d'une cuisine fermée dans un bungalow des années 1960",
              image: {
                src: "/images/generated/spaces/space-cuisine-project-02.webp",
                alt: "Illustration : cuisine ouverte sur la salle à manger d'un bungalow",
              },
              footerCtaLabel: "Voir la cuisine",
            },
            {
              title: "Rénovation après sinistre",
              href: "/services/renovation/apres-sinistre",
              description:
                "On remet en état les sous-sols de Laval-Ouest après une crue de la rivière",
              image: {
                src: "/images/generated/services/service-renovation-project-02.webp",
                alt: "Illustration : intérieur refait après une crue",
              },
              footerCtaLabel: "Voir le service",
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
          heading: "Aussi desservies près de Laval",
          columns: "2",
          items: [
            {
              title: "L'Île-Bizard–Sainte-Geneviève",
              href: "/zones/ile-bizard-sainte-genevieve",
            },
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
            },
            {
              title: "Saint-Laurent",
              href: "/zones/saint-laurent",
            },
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
          heading: "Questions fréquentes à Laval",
          items: [
            {
              q: "Quel permis faut-il pour agrandir une maison à Laval ?",
              a: "Le formulaire « Construction amélioration » de la Ville, qui couvre rallonge, garage attaché, solarium et étage. Laval refuse une demande incomplète : nous montons le dossier et le déposons avec votre procuration.",
            },
            {
              q: "Combien coûte agrandir une maison à Laval ?",
              a: "Dans le grand Montréal en 2026, une rallonge d'un étage coûte de 125 000 $ à 200 000 $. Les frais du permis de Laval entrent dans notre soumission.",
            },
            {
              q: "Combien coûte une salle de bain rénovée à Laval ?",
              a: "Une salle de bain complète coûte de 15 000 $ à 35 000 $ avant taxes, selon la céramique et la plomberie à déplacer. On visite la pièce, puis on vous remet le prix par écrit.",
            },
            {
              q: "Quel permis faut-il pour rénover à Laval ?",
              a: "La Ville sépare la rénovation intérieure et l'extérieure en deux permis. On choisit le bon, on dépose la demande en ligne et on suit le dossier jusqu'à l'envoi du permis par courriel.",
            },
            {
              q: "Ma maison de Laval-Ouest est en zone inondable, est-ce bloquant ?",
              a: "Pas forcément. Ces zones sont délimitées par des cotes de crue inscrites au règlement de zonage, issues d'une étude approuvée en 2014. Nous vérifions la cote de votre adresse avant de dessiner.",
            },
            {
              q: "Que faire d'un sous-sol inondé à Fabreville ou à Sainte-Dorothée ?",
              a: "On intervient une fois les lieux asséchés : démolition ciblée, assainissement, puis reconstruction. Le drain, la pompe et le clapet sont repris, et le bas des murs reçoit des matériaux qui supportent une récidive.",
            },
            {
              q: "Faut-il craindre la vermiculite dans un bungalow de Duvernay ?",
              a: "C'est à vérifier. Les combles des maisons bâties entre 1980 et 1990 en contiennent parfois. Un échantillon part au laboratoire avant qu'on ouvre le plafond, et le résultat change la méthode, pas le projet.",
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
          heading: "Un agrandissement ou une rénovation à Laval ?",
          intro:
            "Dites-nous le secteur et les travaux souhaités. On fixe la visite.",
          city: "Laval",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
