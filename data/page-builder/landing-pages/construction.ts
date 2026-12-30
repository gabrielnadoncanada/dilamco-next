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
//
// 2026-12-30 : Google Ads note la page « sous la moyenne » pour « entrepreneur
// général », « rénovation clé en main » et « general contractor west island » :
// H1 sur ces mots, bloc prix (fourchettes des pages services et du marché pour
// l'agrandissement) et question « clé en main ».
//
// Variantes du hero par type de travaux : fourchettes reprises des pages
// services (salle de bain, cuisine, sous-sol, après sinistre) ; aucune
// fourchette inventée pour les autres. Photos réelles seulement.
import type { PageTemplateData } from "@/features/page-builder";
import type { LandingServiceVariants } from "./types";

export const serviceVariants: LandingServiceVariants = {
  "salle-de-bain": {
    heading: "Rénovation de salle de bain dans l'Ouest-de-l'Île",
    description:
      "Plomberie, ventilation, étanchéité, céramique et vanité. Un entrepreneur général licencié s'occupe de tout, permis compris.",
    pricePoint: "Salle de bain complète : 15 000 $ à 35 000 $",
    image: {
      src: "/images/realisations/salle-de-bain-douche-italienne-verre-01.webp",
      alt: "Douche de plain-pied avec paroi de verre",
    },
  },
  cuisine: {
    heading: "Rénovation de cuisine dans l'Ouest-de-l'Île",
    description:
      "Démolition, plomberie, électricité, armoires et comptoirs, coordonnés par un seul entrepreneur général licencié.",
    pricePoint: "Cuisine complète : 25 000 $ à 50 000 $",
    image: {
      src: "/images/realisations/cuisine-blanche-ilot-quartz-01.webp",
      alt: "Cuisine blanche avec îlot de quartz",
    },
  },
  "sous-sol": {
    heading: "Sous-sol, drain français et finition dans l'Ouest-de-l'Île",
    description:
      "Drain français, clapets antiretour, isolation et finition. On règle l'eau avant de fermer les murs.",
    pricePoint: "Sous-sol complet : 40 000 $ à 80 000 $",
  },
  "apres-sinistre": {
    heading: "Reconstruction après un dégât d'eau ou un incendie",
    description:
      "On documente les dommages pour votre assureur, on demande le permis et on remet la maison en état.",
    pricePoint: "Sous-sol reconstruit : 35 000 $ à 85 000 $",
  },
  toiture: {
    heading: "Réfection de toiture dans l'Ouest-de-l'Île",
    description:
      "Bardeaux ou toit plat, pontage, ventilation et isolation de l'entretoit, par un entrepreneur licencié pour les couvertures.",
  },
  "portes-et-fenetres": {
    heading: "Remplacement de portes et fenêtres dans l'Ouest-de-l'Île",
    description:
      "Fenêtres, porte patio, porte d'entrée et fenêtre de sous-sol, mesurées, posées étanches et finies dedans comme dehors.",
  },
  agrandissement: {
    heading: "Agrandissement de maison dans l'Ouest-de-l'Île",
    description:
      "Zonage, plans, permis de la Ville, fondation et structure, coordonnés par un entrepreneur général licencié.",
  },
  plancher: {
    heading: "Pose de plancher de bois franc ou de céramique",
    description:
      "On vérifie le sous-plancher, on corrige les niveaux, puis on pose et on finit les transitions entre les pièces.",
    image: {
      src: "/images/realisations/plancher-bois-franc-neuf-01.webp",
      alt: "Plancher de bois franc neuf",
    },
  },
  "renovation-complete": {
    heading: "Rénovation de plusieurs pièces avec un seul entrepreneur",
    description:
      "Un seul contrat, un seul échéancier et un seul responsable pour la cuisine, les salles de bain et le sous-sol.",
  },
  commercial: {
    heading: "Rénovation de bureaux et de petits commerces",
    description:
      "Planchers, plafonds, peinture et salles de bain, avec une licence RBQ d'entrepreneur général pour tout type de bâtiment.",
  },
};

export const page: PageTemplateData = {
  template: "landing",
  metadata: {
    title: "Entrepreneur général, rénovation clé en main à Montréal",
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
          heading: "Entrepreneur général à Montréal et dans l'Ouest-de-l'Île",
          description:
            "Rénovation clé en main : salle de bain, cuisine, sous-sol ou agrandissement. On gère le permis, les corps de métier et le chantier.",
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
              "Trois champs, trente secondes. On vous rappelle pour fixer la visite.",
            submitLabel: "Demander ma soumission",
            note: "Sans engagement. Votre numéro sert seulement à vous rappeler pour ce projet.",
          },
        },
      },
    },
    {
      id: "avis",
      content: {
        type: "grid",
        variant: "google-reviews",
        props: {
          heading: "Ce que nos clients en disent",
        },
      },
    },
    {
      id: "travaux",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "Rénovation clé en main : ce qu'on prend en charge",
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
      id: "prix",
      content: {
        type: "grid",
        variant: "price-tiles",
        props: {
          heading: "Combien coûtent les travaux",
          tiles: [
            {
              title: "Cuisine complète",
              price: "25 000 $ à 50 000 $",
              includes: [
                "Armoires, comptoir et dosseret",
                "Plomberie et électricité refaites",
              ],
            },
            {
              title: "Sous-sol complet",
              price: "40 000 $ à 80 000 $",
              featured: true,
              includes: [
                "Isolation, gypse et plancher",
                "Éclairage, prises et finition",
              ],
            },
            {
              title: "Rallonge d'un étage",
              price: "125 000 $ à 200 000 $",
              includes: [
                "Fondation, charpente et toit",
                "Prix du marché montréalais de 2026",
              ],
            },
          ],
          note: "Prix avant taxes. Le prix ferme est écrit dans votre soumission, après la visite gratuite.",
          action: {
            label: "Demander mon prix",
            href: "#soumission",
            variant: "primary",
          },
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
                src: "/images/realisations/salle-de-bain-douche-coulissante-vaudreuil-dorion-01.webp",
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
              q: "Que comprend une rénovation clé en main ?",
              a: "Le permis, la démolition, la plomberie, l'électricité, les matériaux et la finition, dans un seul contrat. Vous parlez à un seul responsable et vous recevez une seule facture.",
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
