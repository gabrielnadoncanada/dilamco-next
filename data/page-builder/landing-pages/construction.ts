// Page d'atterrissage Google Ads (Recherche) — refaite le 2026-12-01.
// Noindex et hors sitemap (app/[locale]/landing/layout.tsx, next-sitemap.config.js).
// Trafic visé : « entrepreneur général », « rénovation salle de bain / cuisine »,
// « drain français », « couvreur », « portes et fenêtres » (Keyword Planner,
// ville de Montréal, 2026-12-01). `?travaux=<valeur>` présélectionne le type de
// travaux du formulaire (valeurs : lib/quick-form-services.ts).
// Faits utilisés, tous déjà publiés ailleurs sur le site : licence RBQ depuis
// 2004 (registre), cautionnement de 40 000 $ (à propos), note Google (SITE.reviews),
// fourchette d'une salle de bain complète 15 000 $ à 35 000 $ (page salle de bain),
// rappel sous 24 à 48 heures ouvrables (contact).
import type { PageTemplateData } from "@/features/page-builder";

export const page: PageTemplateData = {
  template: "landing",
  metadata: {
    title: "Entrepreneur général en rénovation, Ouest-de-l'Île",
    description:
      "Salle de bain, cuisine, sous-sol, toiture ou agrandissement : un entrepreneur général licencié RBQ depuis 2004 gère le permis et le chantier.",
    path: "/landing/construction",
  },
  blocks: [
    {
      id: "hero",
      content: {
        type: "hero",
        variant: "lead-form",
        props: {
          eyebrow: "Ouest-de-l'Île · Montréal · Laval",
          heading: "Un entrepreneur général pour toute votre rénovation",
          description:
            "Salle de bain, cuisine, sous-sol, toiture ou agrandissement. On gère le permis, les corps de métier et le chantier.",
          points: [
            "Licence RBQ active depuis 2004",
            "Visite et soumission écrite gratuites",
            "Rappel sous 24 à 48 heures ouvrables",
          ],
          callLabel: "Appeler le",
          image: {
            src: "/images/realisations/cuisine-aire-ouverte-ilot-colonnes-01.webp",
            alt: "Cuisine à aire ouverte avec îlot, après une rénovation complète",
          },
          form: {
            heading: "Demandez votre soumission gratuite",
            intro:
              "Nom, téléphone et type de travaux suffisent. On vous rappelle pour fixer la visite.",
            submitLabel: "Demander ma soumission",
            serviceQueryParam: "travaux",
          },
        },
      },
    },
    {
      id: "travaux",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "Les travaux qu'on prend en charge",
          columns: "2",
          items: [
            {
              title: "Salle de bain et cuisine",
              icon: "bath",
              bullets: [
                "Plomberie, ventilation et étanchéité refaites",
                "Céramique, armoires et comptoirs posés",
                "Salle de bain complète : 15 000 $ à 35 000 $",
              ],
            },
            {
              title: "Sous-sol et fondation",
              icon: "droplets",
              bullets: [
                "Drain français et clapets antiretour",
                "Isolation et finition du sous-sol",
                "Remise en état après un dégât d'eau",
              ],
            },
            {
              title: "Toiture, portes et fenêtres",
              icon: "roof",
              bullets: [
                "Réfection de toiture et isolation de l'entretoit",
                "Remplacement de portes et de fenêtres",
                "Planchers de bois franc ou de céramique",
              ],
            },
            {
              title: "Agrandissement et commercial",
              icon: "hardHat",
              bullets: [
                "Agrandissement avec plans et permis de la Ville",
                "Rénovation complète de plusieurs pièces",
                "Bureaux, salles de bain et petits commerces",
              ],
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
          heading: "Des chantiers qu'on a livrés",
          tiles: [
            {
              kind: "image",
              span: "wide",
              image: {
                src: "/images/realisations/cuisine-blanche-ilot-quartz-01.webp",
                alt: "Cuisine blanche avec îlot de quartz",
              },
            },
            {
              kind: "stat",
              value: "2004",
              label: "Licence RBQ délivrée, toujours active",
            },
            {
              kind: "image",
              span: "tall",
              image: {
                src: "/images/realisations/salle-de-bain-douche-italienne-verre-01.webp",
                alt: "Douche de plain-pied avec paroi de verre",
              },
            },
            {
              kind: "stat",
              value: "40 000 $",
              label: "Cautionnement déposé pour protéger nos clients",
            },
            {
              kind: "image",
              image: {
                src: "/images/realisations/escalier-rampe-verre-finition-interieure-01.webp",
                // Le nom du fichier dit « escalier », la photo montre une salle de bain.
                alt: "Salle de bain rénovée avec douche vitrée et vanité blanche",
              },
            },
            {
              kind: "image",
              image: {
                src: "/images/realisations/plancher-bois-franc-neuf-01.webp",
                alt: "Plancher de bois franc neuf",
              },
            },
          ],
        },
      },
    },
    {
      id: "etapes",
      content: {
        type: "process",
        variant: "horizontal-steps-cards",
        props: {
          heading: "Ce qui se passe après votre demande",
          steps: [
            {
              number: "1",
              title: "On vous rappelle",
              description:
                "Sous 24 à 48 heures ouvrables, pour comprendre le projet.",
            },
            {
              number: "2",
              title: "Visite gratuite",
              description:
                "On mesure et on regarde la plomberie, l'électricité et l'humidité.",
            },
            {
              number: "3",
              title: "Soumission écrite",
              description:
                "Démolition, matériaux, main-d'œuvre et permis, chiffrés séparément.",
            },
            {
              number: "4",
              title: "Contrat et permis",
              description:
                "Un contrat écrit avec l'échéancier, puis on demande le permis.",
            },
            {
              number: "5",
              title: "Chantier",
              description:
                "Un seul responsable coordonne les corps de métier jusqu'à la fin.",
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
          heading: "Questions avant de nous appeler",
          items: [
            {
              q: "Combien coûte une rénovation avec Dilamco ?",
              a: "Le prix dépend surtout de la plomberie qu'on déplace et des finis choisis. Une salle de bain complète coûte de 15 000 $ à 35 000 $. Après la visite, la soumission écrite vous donne le prix de votre projet.",
            },
            {
              q: "Dans quels secteurs travaillez-vous ?",
              a: "Notre base est à Pierrefonds-Roxboro. On travaille dans tout l'Ouest-de-l'Île, à Montréal, à Laval, sur la Rive-Sud et dans Vaudreuil-Soulanges.",
            },
            {
              q: "Qui demande le permis à la Ville ?",
              a: "Nous. On prépare la demande avec les plans, on la dépose à votre ville ou à votre arrondissement et on reçoit l'inspecteur sur le chantier.",
            },
            {
              q: "Comment vérifier votre licence avant de signer ?",
              a: "Cherchez le numéro 8306-0806-27 dans le registre public de la Régie du bâtiment du Québec. Il montre une licence d'entrepreneur général délivrée en 2004 et toujours valide.",
            },
            {
              q: "Faites-vous aussi des locaux commerciaux ?",
              a: "Oui, des bureaux et de petits commerces : planchers, plafonds, peinture et salles de bain. Choisissez « Commercial » dans le formulaire et décrivez les pièces à refaire.",
            },
          ],
        },
      },
    },
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-split-actions",
        props: {
          heading: "Un projet de rénovation ? Parlons-en.",
          intro:
            "Appelez-nous du lundi au vendredi, de 8 h à 17 h, ou laissez vos coordonnées dans le formulaire.",
          actions: [
            {
              label: "Appeler le 514 820-0773",
              href: "tel:+15148200773",
              variant: "paper",
            },
            {
              label: "Remplir le formulaire",
              href: "#soumission",
              variant: "ghost-light",
            },
          ],
        },
      },
    },
  ],
};
