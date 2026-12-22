// Page zone Ahuntsic-Cartierville, angle « agrandissement de maison ». Search
// Console, 20 sept. au 20 déc. 2026 : 497 affichages, 0 clic, sur « agrandissement
// maison ahuntsic-cartierville » (positions 38 à 62), sans page dédiée.
//
// Sources locales (consultées le 2026-12-22) :
// - Ville de Montréal, « Les 2 étapes à suivre pour demander un permis à
//   Ahuntsic-Cartierville » (séance d'information obligatoire avant tout dépôt, sans
//   rendez-vous au comptoir ou par téléphone ; comptoir au 555, rue Chabanel Ouest,
//   6e étage, fermé le mercredi) :
//   https://montreal.ca/articles/les-2-etapes-suivre-pour-demander-un-permis-ahuntsic-cartierville-5611
// - Ville de Montréal, « Obtenir un permis pour l'agrandissement d'un immeuble »,
//   section Ahuntsic-Cartierville (9,80 $ par 1 000 $ de travaux ; plans de structure
//   par un ingénieur ; cuvettes topographiques ; taux d'implantation maximal ; permis
//   de 18 mois, travaux commencés dans les 12 mois). Le minimum résidentiel n'y est
//   pas écrit : ne pas l'afficher.
//   https://montreal.ca/demarches/obtenir-un-permis-pour-lagrandissement-dun-immeuble?arrondissement=AC
// - Ville de Montréal, « Demander un permis d'abattage d'arbre », section AC (tronc de
//   10 cm et plus à 1,3 m du sol ; arbre dans l'aire de construction ou à moins de 3 m :
//   compris dans la demande de permis, 136 $ de plus ; remplacement dans les 12 mois) :
//   https://montreal.ca/demarches/demander-un-permis-dabattage-darbre-sur-un-terrain-prive?arrondissement=AC
// - Ville de Montréal, démarche PIIA (2 à 4 mois après un dossier complet, comité puis
//   conseil d'arrondissement) et règlement sur les tarifs de l'arrondissement, art. 13
//   (617 $ pour un agrandissement de 10 à moins de 250 m²) :
//   https://montreal.ca/demarches/faire-approuver-un-projet-lie-un-plan-dimplantation-et-dintegration-architecturale?arrondissement=AC
//   https://ville.montreal.qc.ca/documents/Adi_Public/CA_Ahu/CA_Ahu_DA_ORDI_2024-11-11_19h00_40.21_REG_tarifs2025.pdf
// - Ville de Montréal, « Évaluation du patrimoine urbain, arrondissement
//   d'Ahuntsic-Cartierville » (cottages jumelés de la Ligue ouvrière catholique dès 1948,
//   Domaine Saint-Sulpice dès 1962, duplex à toit plat de Cartierville, site patrimonial
//   du Sault-au-Récollet) :
//   https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/01_evaluation_patrimoine_ahu.pdf
// - Loi sur les architectes, art. 16.1 (jumelé ou 4 logements et moins, moins de 300 m²,
//   au plus deux étages et un sous-sol) :
//   https://www.legisquebec.gouv.qc.ca/fr/document/lc/A-21
// Prix : marché du grand Montréal, déjà publiés sur la page Agrandissement de maison.
// Aucun chantier livré ici : ne pas en laisser entendre un.

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneAhuntsicCartiervillePage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Agrandissement de maison à Ahuntsic-Cartierville",
    description:
      "Agrandir une maison ou un duplex à Ahuntsic-Cartierville : règles de l'arrondissement, coût du permis, arbres, délais et prix. Entrepreneur général RBQ.",
    path: "/zones/ahuntsic-cartierville",
    ogAlt: "Agrandissement de maison à Ahuntsic-Cartierville avec Dilamco",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Zones desservies", url: SITE.url + "/zones" },
    {
      name: "Ahuntsic-Cartierville",
      url: SITE.url + "/zones/ahuntsic-cartierville",
    },
  ],
  service: {
    name: "Agrandissement de maison à Ahuntsic-Cartierville",
    description:
      "Rallonge, ajout d'étage et rénovation de maisons jumelées, de duplex et de bungalows à Ahuntsic-Cartierville, avec le dossier de permis de l'arrondissement.",
    url: SITE.url + "/zones/ahuntsic-cartierville",
    serviceType: "Agrandissement de maison",
    areaServed: [
      "Ahuntsic-Cartierville",
      "Ahuntsic",
      "Cartierville",
      "Nouveau-Bordeaux",
      "Sault-au-Récollet",
      "Domaine Saint-Sulpice",
      "Youville",
    ],
  },
  blocks: [
    {
      id: "hero",
      content: {
        type: "hero",
        variant: "zone",
        props: {
          eyebrow: "Agrandissement de maison à",
          heading: "Ahuntsic-Cartierville",
          description:
            "Une rallonge derrière un jumelé, un étage sur un bungalow : on règle le permis de l'arrondissement, puis on construit.",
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
            src: "/images/generated/renovation/renovation-extension-hero-01.webp",
            alt: "Séjour agrandi vers la cour, ouvert sur la cuisine d'une maison de brique",
          },
          facts: [
            {
              label: "Notre base",
              value: "Pierrefonds-Roxboro, dans l'ouest de l'île",
            },
            {
              label: "Comptoir des permis",
              value: "Rue Chabanel Ouest, au 6e étage, fermé le mercredi",
            },
            {
              label: "Coût du permis",
              value: "9,80 $ par tranche de 1 000 $ de travaux",
            },
            {
              label: "Premier retour",
              value: "On vous écrit en 24 à 48 heures ouvrables",
            },
          ],
        },
      },
    },
    {
      id: "secteurs",
      content: {
        type: "split",
        variant: "fact-sheet",
        props: {
          heading: "Ce que votre secteur change au projet",
          rows: [
            {
              label: "Ahuntsic Ouest",
              value:
                "Un jumelé de brique des années 1950 partage un mur avec le voisin : la rallonge se fait vers la cour.",
            },
            {
              label: "Domaine Saint-Sulpice",
              value:
                "Le quartier s'est bâti à partir de 1962 sur des rues très ombragées. On place la rallonge selon les arbres.",
            },
            {
              label: "Cartierville",
              value:
                "Beaucoup de duplex à toit plat. Un étage de plus dépend de la fondation et de la hauteur permise.",
            },
            {
              label: "Sault-au-Récollet",
              value:
                "L'ancien village est un site patrimonial. Une rallonge y est jugée aussi sur son apparence.",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-approach-01.webp",
            alt: "Plans, échantillons et maquette d'une rallonge vitrée à l'arrière d'une maison",
          },
        },
      },
    },
    {
      id: "permis",
      content: {
        type: "split",
        variant: "steps-2x2-cta",
        props: {
          heading: "Le permis d'agrandissement, étape par étape",
          description:
            "À Ahuntsic-Cartierville, une séance d'information passe avant tout dépôt de demande. Voici l'ordre à suivre avant de creuser.",
          steps: [
            {
              label: "1. Séance d'information",
              description:
                "Elle est obligatoire et se fait au comptoir, sans rendez-vous, ou au téléphone. On y confirme les règles de votre adresse.",
            },
            {
              label: "2. Terrain vérifié",
              description:
                "Part du terrain qu'on peut bâtir, arbres, et cuvette où l'eau s'accumule lors des fortes pluies.",
            },
            {
              label: "3. Plans et calculs",
              description:
                "Certificat de localisation, façades, plan de chaque niveau et structure calculée par un ingénieur.",
            },
            {
              label: "4. Dépôt et chantier",
              description:
                "Le permis vaut 18 mois, et les travaux doivent commencer dans les 12 premiers.",
            },
          ],
          actions: [
            {
              label: "Comparer les villes",
              href: "/blogue/permis-agrandissement-maison",
              variant: "ghost",
            },
          ],
        },
      },
    },
    {
      id: "services",
      content: {
        type: "grid",
        variant: "image-cards-slider",
        props: {
          heading: "Nos travaux à Ahuntsic-Cartierville",
          items: [
            {
              title: "Rallonge ou étage",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "Une grande cuisine côté cour, ou des chambres au-dessus d'un bungalow",
              image: {
                src: "/images/generated/services/service-renovation-project-03.webp",
                alt: "Grande cuisine en chêne avec îlot et fenêtres sur la cour",
              },
              footerCtaLabel: "Voir les prix",
            },
            {
              title: "Drain et fondation",
              href: "/services/renovation/drain-francais-fondation",
              description:
                "À refaire pendant que la pelle est là pour creuser la rallonge",
              image: {
                src: "/images/generated/renovation/renovation-drain-fondation-hero-01.webp",
                alt: "Mini-pelle devant la fondation dégagée d'une maison de brique",
              },
              footerCtaLabel: "Voir le drain",
            },
            {
              title: "Sous-sol",
              href: "/services/renovation/sous-sol",
              description:
                "Une pièce de plus sans toucher au terrain, si la hauteur le permet",
              image: {
                src: "/images/generated/spaces/space-sous-sol-hero-01.webp",
                alt: "Sous-sol fini en salle familiale",
              },
              footerCtaLabel: "Voir le sous-sol",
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
          heading: "Agrandir à Ahuntsic-Cartierville, vos questions",
          items: [
            {
              q: "Combien coûte un agrandissement à Ahuntsic-Cartierville ?",
              a: "Comptez de 125 000 $ à 200 000 $ pour une rallonge d'un étage, aux prix du marché montréalais en 2026. Pour 150 000 $ de travaux, le permis revient à 1 470 $ au tarif 2026.",
            },
            {
              q: "Mon projet passera-t-il devant un comité ?",
              a: "Seulement dans certaines zones ou pour un bâtiment patrimonial. L'étude d'apparence, appelée PIIA, prend de 2 à 4 mois une fois le dossier complet. Elle coûte 617 $ pour un agrandissement de 10 à 250 m².",
            },
            {
              q: "Peut-on couper un arbre pour faire place à la rallonge ?",
              a: "Oui, s'il pousse dans l'aire des travaux ou à moins de 3 mètres. L'abattage s'ajoute alors à la demande de permis, pour 136 $. Chaque arbre coupé doit être remplacé dans les 12 mois.",
            },
            {
              q: "Faut-il un architecte pour agrandir un jumelé ou un duplex ?",
              a: "Pas toujours. La loi en dispense un bâtiment qui garde au plus deux étages et un sous-sol, et moins de 300 m² de plancher après les travaux. Les plans de structure d'un ingénieur restent exigés.",
            },
            {
              q: "Que change une cuvette sur mon terrain ?",
              a: "La Ville demande alors une photo qui montre jusqu'où l'eau peut monter. On consulte sa carte des cuvettes avant de dessiner une porte ou une fenêtre près du sol.",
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
          heading: "Aussi desservies autour d'Ahuntsic-Cartierville",
          columns: "3",
          items: [
            {
              title: "Montréal",
              href: "/zones/montreal",
            },
            {
              title: "Saint-Laurent",
              href: "/zones/saint-laurent",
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
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "Une pièce de plus à Ahuntsic-Cartierville ?",
          intro:
            "Dites-nous la rue, le type de maison et la pièce qui manque. On regarde ce que le terrain permet.",
          city: "Ahuntsic-Cartierville",
          submitLabel: "Parler de mon projet",
        },
      },
    },
  ],
};
