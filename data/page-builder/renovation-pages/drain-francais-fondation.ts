import type { PageTemplateData } from "@/features/page-builder";
import { zoneLinksBlock } from "./zone-links";
import { SITE } from "@/seo/schema/site";

// Page créée le 2026-12-13 (volumes Google Ads Montréal, DataForSEO) :
// french drain 480, drain français 170, foundation repair 110, réparation
// fondation 40 par mois. Positionnement entrepreneur général : l'excavation est
// confiée à un sous-traitant licencié, Dilamco coordonne et signe le contrat
// (étanchéité = sous-catégorie RBQ 7). Faits tirés des soumissions réelles :
// ouverture de dalle, excavation et clapet antiretour tout métal, injection de
// fissures, remise en état. Aucun prix publié : pas de soumission de drain
// français extérieur fournie par Sean.
export const renovationDrainFondationPage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Drain français et fondation dans l'Ouest-de-l'Île",
    description:
      "Remplacement de drain français, membrane de fondation, injection de fissures et clapet antiretour, coordonnés par un entrepreneur général licencié RBQ.",
    path: "/services/renovation/drain-francais-fondation",
    ogAlt: "Drain français neuf posé le long d'une fondation de maison en brique",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Services", url: SITE.url + "/services" },
    { name: "Rénovation", url: SITE.url + "/services/renovation" },
    {
      name: "Drain français et fondation",
      url: SITE.url + "/services/renovation/drain-francais-fondation",
    },
  ],
  service: {
    name: "Drain français et réparation de fondation",
    description:
      "Remplacement de drain français, imperméabilisation des murs de fondation, injection de fissures, clapet antiretour et pompe de puisard, coordonnés par un entrepreneur général titulaire des sous-catégories RBQ 1.2, 1.3 et 7 (étanchéité).",
    url: SITE.url + "/services/renovation/drain-francais-fondation",
    serviceType: "Drain français et imperméabilisation de fondation",
    areaServed: [
      "Pierrefonds-Roxboro",
      "Ouest-de-l'Île",
      "Montréal",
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
          heading: "Drain français et réparation de fondation dans l'Ouest-de-l'Île",
          description:
            "On trouve d'où vient l'eau, puis on coordonne l'excavation, le drain, la membrane et le remblai sous un seul contrat.",
          actions: [
            {
              label: "Demander une soumission",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Après un dégât d'eau",
              href: "/services/renovation/apres-sinistre",
              variant: "ghost",
            },
          ],
          badges: ["Un seul contrat"],
          image: {
            src: "/images/generated/renovation/renovation-drain-fondation-hero-01.webp",
            alt: "Tranchée le long d'une fondation avec membrane et drain neuf",
          },
          imageSide: "left",
          caption: "Maisons de l'Ouest-de-l'Île et de Laval",
        },
      },
    },
    {
      id: "travaux",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "Les travaux de fondation qu'on coordonne",
          columns: "2",
          items: [
            {
              title: "Drain français",
              icon: "shovel",
              bullets: [
                "On inspecte le drain existant par caméra",
                "On pose un drain perforé neuf dans la pierre nette",
                "On le raccorde au puisard ou au réseau selon la ville",
              ],
            },
            {
              title: "Imperméabilisation",
              icon: "droplets",
              bullets: [
                "On dégage le mur de fondation jusqu'à la semelle",
                "On pose une membrane à excroissances contre le béton",
                "On remblaie en pente pour éloigner l'eau de la maison",
              ],
            },
            {
              title: "Fissures de fondation",
              icon: "brickWall",
              bullets: [
                "On injecte les fissures par l'intérieur, sans excaver",
                "On fait venir un ingénieur pour une fissure horizontale",
                "On refait le crépi et les coins de béton abîmés",
              ],
            },
            {
              title: "Refoulement d'égout",
              icon: "wrench",
              bullets: [
                "On installe un clapet antiretour sur le drain principal",
                "On ouvre la dalle au bon endroit, puis on refait le béton",
                "On remplace ou on ajoute la pompe de puisard",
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
          heading: "Comment on règle l'eau au sous-sol",
          steps: [
            {
              number: "1",
              title: "Diagnostic",
              description:
                "Drain, fissure, pente du terrain ou refoulement : on trouve la vraie cause.",
            },
            {
              number: "2",
              title: "Prix écrit",
              description:
                "Excavation, drain, membrane et remise en état sont chiffrés séparément.",
            },
            {
              number: "3",
              title: "Excavation",
              description:
                "Un sous-traitant licencié creuse le long des murs touchés.",
            },
            {
              number: "4",
              title: "Drain et membrane",
              description:
                "Drain neuf, pierre nette et membrane, puis remblai compacté.",
            },
            {
              number: "5",
              title: "Remise en état",
              description:
                "Terrain, entrée et sous-sol remis en ordre avant notre départ.",
            },
          ],
        },
      },
    },
    {
      id: "signes",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Injecter une fissure ou refaire le drain",
          intro:
            "L'eau au sous-sol a plusieurs causes. Ces signes orientent le diagnostic avant de creuser.",
          items: [
            {
              title: "Eau au pied d'un seul mur",
              description: "une fissure ou la pente du terrain est souvent en cause.",
            },
            {
              title: "Eau le long de plusieurs murs",
              description: "le drain français est probablement colmaté ou écrasé.",
            },
            {
              title: "Boue orangée dans le puisard",
              description: "l'ocre ferreuse bouche le drain, un nettoyage peut suffire.",
            },
            {
              title: "Eau qui remonte par le drain de plancher",
              description: "c'est un refoulement d'égout, il faut un clapet antiretour.",
            },
          ],
          actions: [
            {
              label: "Finir le sous-sol",
              href: "/services/renovation/sous-sol",
              variant: "ghost",
            },
            {
              label: "Demander une soumission",
              href: "/contact",
              variant: "primary",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-drain-fondation-approach-01.webp",
            alt: "Fissure de fondation préparée pour l'injection au sous-sol",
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
          heading: "Questions sur le drain français et la fondation",
          items: [
            {
              q: "Combien coûte un drain français ?",
              a: "Le prix dépend de la longueur de mur à dégager, de la profondeur, de l'accès pour la machinerie et de ce qu'il faut remettre en état : entrée, terrasse ou plates-bandes. On chiffre par écrit après le diagnostic.",
            },
            {
              q: "Comment savoir si mon drain français est bouché ?",
              a: "De l'eau au bas de plusieurs murs, une odeur d'humidité ou un puisard qui ne se remplit plus sont des indices. Une inspection par caméra montre l'état réel du drain avant de décider de creuser.",
            },
            {
              q: "Faut-il un permis pour refaire un drain français ?",
              a: "Plusieurs villes et arrondissements en exigent un pour l'excavation ou le raccordement au réseau. On vérifie les règles de votre ville et on dépose la demande avant de creuser.",
            },
            {
              q: "Une fissure dans la fondation est-elle grave ?",
              a: "Une fine fissure verticale vient souvent du retrait du béton et se répare par injection. Une fissure horizontale, en escalier ou qui s'élargit demande l'avis d'un ingénieur avant les travaux. On le coordonne.",
            },
            {
              q: "Mon assurance paie-t-elle les travaux ?",
              a: "L'usure d'un drain est rarement couverte. Les dommages d'un refoulement d'égout le sont souvent, si votre police inclut cet avenant. On documente les dégâts en photos pour votre réclamation.",
            },
          ],
        },
      },
    },
    zoneLinksBlock("fr", "Drain français et fondation dans votre ville"),
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "De l'eau au sous-sol ou une fissure qui s'élargit ?",
          intro:
            "On trouve la cause sur place, puis vous recevez un prix écrit.",
          service: "drain-fondation",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
