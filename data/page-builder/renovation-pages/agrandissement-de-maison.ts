import type { PageTemplateData } from "@/features/page-builder";
import { zoneLinksBlock } from "./zone-links";
import { SITE } from "@/seo/schema/site";

export const agrandissementMaisonPage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Agrandissement de maison, Ouest-de-l'Île et Montréal",
    description:
      "Rallonge, garage ou étage supplémentaire dans l’Ouest-de-l’Île ? Préparez votre liste de documents et faites examiner votre projet avec ou sans plans.",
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
            "On vérifie le zonage, on fait faire les plans, on coule la fondation et on raccorde à votre maison.",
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
                "On relève la fondation, la structure et les services",
                "Les plans signés par l'ingénieur partent avec la demande",
              ],
            },
            {
              title: "Creusage et fondation",
              icon: "hardHat",
              bullets: [
                "On localise les services souterrains avant de creuser",
                "On coule les semelles plus bas que le niveau de gel",
                "On pose le drain et on imperméabilise la fondation",
              ],
            },
            {
              title: "Charpente, murs et toit",
              icon: "building2",
              bullets: [
                "On monte la charpente selon les plans de l'ingénieur",
                "On installe une poutre là où le mur s'ouvre",
                "Toit, fenêtres et revêtement agencés à votre maison",
              ],
            },
            {
              title: "Raccordements et finition",
              icon: "wrench",
              bullets: [
                "On prolonge le chauffage, la ventilation et les circuits",
                "On fait inspecter avant de fermer les murs",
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
                "On lit le zonage et le certificat de localisation pour savoir ce qui est permis.",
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
      id: "types",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Les types d'agrandissement possibles",
          intro:
            "Le zonage de votre ville et la taille du terrain décident de ce qui est possible.",
          items: [
            {
              title: "Rallonge à l'arrière",
              description: "la plus courante, si la cour laisse assez d'espace.",
            },
            {
              title: "Rallonge sur le côté",
              description: "possible selon la distance avec le terrain du voisin.",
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
              a: "Le règlement de zonage fixe les distances à respecter, la part du terrain que vous pouvez occuper et la hauteur permise. On lit ces règles avec votre certificat de localisation.",
            },
            {
              q: "Faut-il un permis pour agrandir une maison ?",
              a: "Toujours. Ajouter de la surface change l'empreinte du bâtiment : il faut un permis de construction, avec les plans de structure, les coupes et les élévations.",
            },
            {
              q: "Combien coûte le permis et combien de temps prend-il ?",
              a: "Selon la ville, de 8 $ par tranche de 1 000 $ de travaux à Kirkland et à Dorval jusqu'à 14,75 $ à Beaconsfield, plus l'étude PIIA. L'analyse prend environ 30 jours, et au moins 4 mois à Beaconsfield si l'ajout se voit de la rue.",
            },
            {
              q: "Ai-je besoin d'un ingénieur ?",
              a: "Dans presque tous les cas. Les semelles, la charpente et la poutre de remplacement demandent un calcul de charges signé.",
            },
            {
              q: "Combien de temps prend un agrandissement ?",
              a: "On compte en mois. La partie papier, soit les vérifications, les plans et l'analyse de la ville, prend souvent autant de temps que la fondation elle-même.",
            },
            {
              q: "Agrandir ou construire neuf ?",
              a: "Nous ne construisons pas de maisons neuves. Notre licence RBQ couvre la rénovation et l'agrandissement d'un bâtiment existant, pas la construction neuve.",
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
