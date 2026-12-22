// Sources locales (consultées le 2026-09-18) :
// - Ville de Montréal, « Permis et autorisations à L'Île-Bizard–Sainte-Geneviève »
//   (comptoir des permis au 15795, boulevard Gouin Ouest ; travaux exigeant un
//   permis ; « tous les travaux en plaine inondable exigent un permis » ;
//   exemptions) :
//   https://montreal.ca/articles/permis-et-autorisations-lile-bizard-sainte-genevieve-23559
// - Banque d'information 311, « L'Île-Bizard–Sainte-Geneviève – Zone à risque
//   d'inondation » (règles dérivées de la Politique de protection des rives, du
//   littoral et des plaines inondables ; zone de grand courant 0-20 ans ; zone de
//   faible courant 20-100 ans, constructions non immunisées interdites) :
//   http://www1.ville.montreal.qc.ca/banque311/content/l%E2%80%99%C3%AEle-bizard%E2%80%93sainte-genevi%C3%A8ve-%E2%80%93-zone-%C3%A0-risque-d%E2%80%99inondation
// - Ville de Montréal, « Règlements les plus courants à L'Île-Bizard–Sainte-Geneviève »
//   (Règlement sur la construction et la transformation de bâtiments 11-018 ;
//   Règlement sur la protection des bâtiments contre les refoulements d'égout 11-010 ;
//   Division de l'urbanisme, des permis et des inspections, 406, montée de l'Église,
//   514 620-6607) :
//   https://montreal.ca/articles/reglements-les-plus-courants-lile-bizard-sainte-genevieve-23548
// - Inondations de 2017 et 2019 (crue de la rivière des Prairies ; île Bizard et
//   île Mercier submergées ; évacuations préventives en 2019 ; digues de sacs de
//   sable) : https://en.wikipedia.org/wiki/2017_Quebec_floods et
//   https://www.cbc.ca/lite/story/1.5066394
// - Société patrimoine et histoire de l'île Bizard et Sainte-Geneviève (îlot
//   villageois de Sainte-Geneviève déclaré à caractère exceptionnel ; église de
//   1843-1845 de François Baillargé ; maison D'Ailleboust-De-Manthet, 15886, boul.
//   Gouin Ouest, 1845) : https://www.sphib-sg.org/patrimoine/sainte-genevieve/monuments-historiques/
// Permis d'agrandissement (consulté le 2026-11-24) :
// - Ville de Montréal, « Obtenir un permis pour l'agrandissement d'un immeuble »,
//   arrondissement IBZSGV (9,80 $ par tranche de 1 000 $ ; documents exigés, dont plans de
//   structure par un ingénieur et soumission détaillée) :
//   https://montreal.ca/demarches/obtenir-un-permis-pour-lagrandissement-dun-immeuble?arrondissement=IBZSGV
// - Licence RBQ 8306-0806-27 (registre RBQ, consulté 2026-09-18).

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneIleBizardSainteGenevievePage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Agrandissement de maison à L'Île-Bizard",
    description:
      "Agrandissement de maison à L'Île-Bizard–Sainte-Geneviève : zone inondable vérifiée, permis déposé. Sous-sol et reconstruction après inondation aussi, RBQ.",
    path: "/zones/ile-bizard-sainte-genevieve",
    ogAlt: "Rénovation résidentielle à L'Île-Bizard–Sainte-Geneviève par Dilamco",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Zones desservies", url: SITE.url + "/zones" },
    {
      name: "L'Île-Bizard–Sainte-Geneviève",
      url: SITE.url + "/zones/ile-bizard-sainte-genevieve",
    },
  ],
  service: {
    name: "Entrepreneur général à L'Île-Bizard–Sainte-Geneviève",
    description:
      "Rénovation résidentielle et reconstruction après sinistre à L'Île-Bizard–Sainte-Geneviève : permis d'arrondissement, zones inondables, coordination complète par un entrepreneur général licencié RBQ.",
    url: SITE.url + "/zones/ile-bizard-sainte-genevieve",
    serviceType: "Rénovation résidentielle",
    areaServed: [
      "L'Île-Bizard–Sainte-Geneviève",
      "L'Île-Bizard",
      "Sainte-Geneviève",
      "Île Mercier",
      "Boulevard Gouin Ouest",
      "Chemin Cherrier",
      "Montée de l'Église",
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
          heading: "L'Île-Bizard–Sainte-Geneviève",
          description:
            "Agrandissement de maison, sous-sol et reconstruction après inondation pour les maisons de l'île Bizard et de Sainte-Geneviève.",
          actions: [
            {
              label: "Demander une soumission",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Rénovation après sinistre",
              href: "/services/renovation/apres-sinistre",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-hero-01.webp",
            alt: "Illustration : agrandissement d'une maison unifamiliale",
          },
          facts: [
            {
              label: "Notre base",
              value: "Pierrefonds-Roxboro, à dix minutes par le pont",
            },
            {
              label: "Où demander le permis",
              value: "Comptoir des permis, 15795, boulevard Gouin Ouest",
            },
            {
              label: "Type de maisons",
              value: "Des unifamiliales sur grands lots et un village de 1845",
            },
            {
              label: "Premier retour",
              value: "On vous revient en 24 à 48 heures ouvrables",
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
          heading: "Ce qu'il faut savoir avant de rénover sur l'île",
          rows: [
            {
              label: "Risque local",
              value:
                "Les crues de 2017 et de 2019 ont submergé l'île Mercier et forcé des évacuations.",
            },
            {
              label: "Quand un permis est exigé",
              value:
                "En zone inondable, tous les travaux demandent un permis, sans exception.",
            },
            {
              label: "Quartiers",
              value:
                "Les unifamiliales s'alignent sur des lots profonds, chemin Cherrier et boulevard Jacques-Bizard.",
            },
            {
              label: "Projets courants",
              value:
                "Reprendre un sous-sol, agrandir, remettre en état une maison ancienne du boulevard Gouin.",
            },
          ],
          image: {
            src: "/images/generated/spaces/space-sous-sol-materials-01.webp",
            alt: "Illustration : matériaux préparés pour reprendre un sous-sol",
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
          heading: "Combien coûte agrandir sur l'île Bizard",
          intro:
            "Prix courants du grand Montréal en 2026, puis ce que la zone inondable change ici.",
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
              title: "Permis de l'arrondissement",
              description: "9,80 $ par tranche de 1 000 $ de travaux",
            },
            {
              title: "Plaine inondable",
              description: "permis pour tout, et construction immunisée en zone 20-100 ans",
            },
            {
              title: "Plans exigés",
              description: "structure signée par un ingénieur, soumission détaillée",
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
            src: "/images/generated/renovation/renovation-extension-hero-01.webp",
            alt: "Illustration : rallonge ajoutée à l'arrière d'une maison",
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
          heading: "Nos services sur l'île Bizard",
          items: [
            {
              title: "Reprise de sous-sol",
              href: "/services/renovation/sous-sol",
              description:
                "On revoit le drain, le clapet et la pompe avant de refermer les murs",
              image: {
                src: "/images/generated/spaces/space-sous-sol-cinema-01.webp",
                alt: "Illustration : sous-sol aménagé en salle de cinéma",
              },
              footerCtaLabel: "Voir le sous-sol",
            },
            {
              title: "Après sinistre",
              href: "/services/renovation/apres-sinistre",
              description:
                "On remet en état les maisons touchées par la crue autour de l'île Mercier",
              image: {
                src: "/images/generated/services/service-renovation-project-03.webp",
                alt: "Illustration : reconstruction intérieure après une inondation",
              },
              footerCtaLabel: "Voir le service",
            },
            {
              title: "Agrandissement",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "On vérifie la bande riveraine, les marges et les remblais avant de dessiner",
              image: {
                src: "/images/generated/renovation/renovation-extension-approach-01.webp",
                alt: "Illustration : planification d'un agrandissement sur un lot riverain",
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
          heading: "Villes voisines desservies",
          columns: "2",
          items: [
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
            },
            {
              title: "Dollard-des-Ormeaux",
              href: "/zones/dollard-des-ormeaux",
            },
            {
              title: "Kirkland",
              href: "/zones/kirkland",
            },
            {
              title: "Laval",
              href: "/zones/laval",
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
          heading: "Questions fréquentes sur l'île",
          items: [
            {
              q: "Combien coûte un agrandissement de maison sur l'île Bizard ?",
              a: "Une rallonge d'un étage revient de 125 000 $ à 200 000 $ sur fondation, et une rallonge de deux étages de 150 000 $ à 260 000 $, aux prix du marché de 2026 dans la région. En zone inondable, nous validons d'abord si l'agrandissement est permis à votre adresse.",
            },
            {
              q: "Où dépose-t-on une demande de permis sur l'île Bizard ?",
              a: "Au comptoir des permis du 15795, boulevard Gouin Ouest, ou à la Division de l'urbanisme, des permis et des inspections, 406, montée de l'Église, 514 620-6607. Nous montons le dossier et nous le déposons.",
            },
            {
              q: "Puis-je rénover si ma maison est en zone inondable ?",
              a: "Cela dépend de la zone. Dans la plus exposée, les travaux sont interdits sauf les exceptions prévues au règlement. Dans l'autre, la construction doit être protégée contre l'eau. Nous validons l'adresse avant de dessiner.",
            },
            {
              q: "Que faut-il prévoir pour un sous-sol à Sainte-Geneviève ?",
              a: "La maison doit être protégée contre les refoulements d'égout. Le clapet antiretour, la pompe et le drain passent avant la finition, et le bas des murs reçoit des matériaux qui encaissent une remontée d'eau.",
            },
            {
              q: "Peut-on transformer une maison du vieux Sainte-Geneviève ?",
              a: "Oui, à condition de relever l'existant d'abord. Le cœur du village est reconnu comme un ensemble d'intérêt, autour de l'église de 1843-1845 et de la maison D'Ailleboust-De-Manthet, au 15886, boulevard Gouin Ouest.",
            },
            {
              q: "Combien coûte un permis d'agrandissement sur l'île Bizard ?",
              a: "9,80 $ par tranche de 1 000 $ de travaux. L'arrondissement demande le certificat de localisation, le plan d'implantation projetée, les plans de tous les niveaux, les élévations et des plans de structure préparés par un ingénieur, avec une soumission détaillée.",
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
          heading: "Un projet sur l'île Bizard ou à Sainte-Geneviève ?",
          intro:
            "On traverse le pont, on relève la maison et on vous remet un prix.",
          city: "L'Île-Bizard–Sainte-Geneviève",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
