// Section « eau-hiver » et FAQ tuyau gelé / refoulement (ajoutées le 2026-12-16).
// Sources consultées le 2026-12-16 :
// - CAA-Québec, « Tuyau gelé : que faire et comment l'éviter » (mis à jour le 17 déc. 2025) :
//   tuyaux dans les murs extérieurs ou un espace non chauffé les plus vulnérables ; la plupart
//   des polices couvrent les dommages causés par le gel, mais pas les frais du plombier ;
//   garder au moins 10 °C pendant une absence.
//   https://www.caaquebec.com/fr/conseils/entretenir-une-residence/tuyaux-geles-il-faut-agir-vite-et-bien
// - CAA-Québec, « Dégâts d'eau et assurance habitation : couvert ou pas? » (17 avril 2026) :
//   refoulement d'égout couvert seulement avec l'avenant « Dommages par l'eau – Eau du sol et égouts ».
//   https://www.caaquebec.com/fr/pour-vos-assurances/conseils/conseil/sujet/degats-deau-et-assurance-couvert-ou-pas/
// - Ville de Montréal, clapet antiretour obligatoire sur les appareils de plomberie, à garder
//   accessible (mis à jour le 15 juillet 2025).
//   https://montreal.ca/articles/clapet-antiretour-la-cle-pour-prevenir-refoulement-degout-et-inondation-27249
// Dilamco ne fait ni pompage, ni assèchement, ni décontamination (FAQ de cette page).
import type { PageTemplateData } from "@/features/page-builder";
import { zoneLinksBlock } from "./zone-links";
import { SITE } from "@/seo/schema/site";

export const renovationApresSinistrePage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Rénovation après sinistre à Pierrefonds et l'Ouest-de-l'Île",
    description:
      "Reconstruction après dégât d'eau, feu, fumée ou moisissures : portée documentée pour l'assureur, permis et travaux. Entrepreneur général RBQ.",
    path: "/services/renovation/apres-sinistre",
    ogAlt: "Reconstruction après sinistre par un entrepreneur général",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Services", url: SITE.url + "/services" },
    { name: "Rénovation", url: SITE.url + "/services/renovation" },
    {
      name: "Rénovation après sinistre",
      url: SITE.url + "/services/renovation/apres-sinistre",
    },
  ],
  service: {
    name: "Rénovation après sinistre",
    description:
      "Reconstruction après dégât d'eau, feu, fumée ou moisissures par un entrepreneur général : évaluation des dommages, portée et devis détaillés pour la réclamation d'assurance, permis, coordination des corps de métier et remise en état.",
    url: SITE.url + "/services/renovation/apres-sinistre",
    serviceType: "Reconstruction après sinistre",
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
          eyebrow: "Rénovation après sinistre",
          heading: "Reconstruction après un dégât d'eau ou un incendie",
          description:
            "On arrive une fois les lieux asséchés et on reconstruit, de la démolition à la peinture.",
          actions: [
            {
              label: "Demander une évaluation",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Voir le sous-sol",
              href: "/services/renovation/sous-sol",
              variant: "ghost",
            },
          ],
          badges: ["Dossier d'assurance"],
          image: {
            src: "/images/generated/services/service-renovation-project-02.webp",
            alt: "Pièce reconstruite après un dégât d'eau",
          },
          imageSide: "left",
          caption: "Pierrefonds-Roxboro et Ouest-de-l'Île",
        },
      },
    },
    {
      id: "sinistres",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "Ce qu'on reconstruit après un sinistre",
          columns: "2",
          items: [
            {
              title: "Dégât d'eau",
              icon: "droplets",
              bullets: [
                "On ouvre les murs pour voir jusqu'où l'eau s'est rendue",
                "On remplace le gypse, l'isolant et le sous-plancher",
                "On vérifie les poutres avant de refermer",
              ],
            },
            {
              title: "Feu et fumée",
              icon: "hardHat",
              bullets: [
                "On démolit complètement les sections touchées",
                "On refait la structure, les murs et le toit selon les plans",
                "On rebâtit la pièce, de la charpente à la peinture",
              ],
            },
            {
              title: "Moisissures",
              icon: "shieldCheck",
              bullets: [
                "On reconstruit après la décontamination spécialisée",
                "On corrige la cause : ventilation, étanchéité ou drain",
                "On choisit des matériaux qui supportent l'humidité",
              ],
            },
            {
              title: "Sous-sol inondé",
              icon: "layers",
              bullets: [
                "On enlève les finis et l'isolant jusqu'à hauteur saine",
                "On réexamine le drain, la pompe et les fissures",
                "On demande le permis si le sous-sol est refini",
              ],
            },
          ],
        },
      },
    },
    {
      id: "eau-hiver",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "Tuyau gelé ou refoulement d'égout",
          intro:
            "Les deux dégâts d'eau qui reviennent chaque hiver et chaque printemps, et ce qu'on fait après.",
          columns: "2",
          items: [
            {
              title: "Tuyau gelé qui éclate",
              icon: "snowflake",
              bullets: [
                "Fermez l'entrée d'eau principale, puis appelez un plombier",
                "Le gel frappe surtout les tuyaux dans un mur extérieur ou une pièce non chauffée",
                "Une fois le mur sec, on remplace l'isolant, le pare-vapeur et le gypse",
                "Dans une absence prolongée, CAA-Québec conseille de garder au moins 10 °C",
              ],
            },
            {
              title: "Refoulement d'égout",
              icon: "droplets",
              bullets: [
                "Une firme spécialisée nettoie et décontamine avant notre arrivée",
                "Couvert seulement si la police comprend l'avenant eau du sol et égouts",
                "On retire les finis touchés, puis on refait murs, plancher et portes",
                "À Montréal, le clapet antiretour est obligatoire et doit rester accessible",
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
          heading: "Comment se déroule une reconstruction",
          steps: [
            {
              number: "1",
              title: "Visite des lieux",
              description:
                "On relève chaque pièce touchée et on note ce qui est récupérable.",
            },
            {
              number: "2",
              title: "Description et prix",
              description:
                "On décrit les dommages pièce par pièce, avec des photos et un prix.",
            },
            {
              number: "3",
              title: "Contrat et permis",
              description:
                "On signe, puis on dépose une demande si la structure est touchée.",
            },
            {
              number: "4",
              title: "Démolition",
              description:
                "On sort les matériaux atteints et on note les dommages cachés.",
            },
            {
              number: "5",
              title: "Reconstruction",
              description:
                "On refait la plomberie, l'électricité, le gypse et les planchers.",
            },
          ],
        },
      },
    },
    {
      id: "assurance",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Ce qu'on fournit pour votre réclamation",
          intro:
            "On ne remplace ni votre assureur ni son expert du sinistre.",
          items: [
            {
              title: "La liste des dommages, pièce par pièce",
              description: "au lieu d'un seul montant global pour toute la maison.",
            },
            {
              title: "Un prix pour chaque type de travaux",
              description:
                "votre assureur peut comparer chaque ligne avec son propre barème.",
            },
            {
              title: "Des photos de chaque pièce",
              description: "l'état avant les travaux, les ouvertures faites, les dommages cachés.",
            },
            {
              title: "Les améliorations à part",
              description: "ce qui n'est pas lié au sinistre apparaît sur ses propres lignes.",
            },
          ],
          actions: [
            {
              label: "Rénovation clé en main",
              href: "/services/renovation",
              variant: "ghost",
            },
            {
              label: "Demander une évaluation",
              href: "/contact",
              variant: "primary",
            },
          ],
          image: {
            src: "/images/generated/services/service-renovation-project-03.webp",
            alt: "Constat des dommages avant la reconstruction d'une pièce",
          },
        },
      },
    },
    {
      id: "prix",
      content: {
        type: "grid",
        variant: "price-tiles",
        props: {
          heading: "Combien coûte la reconstruction d'un sous-sol inondé",
          tiles: [
            {
              title: "Sous-sol reconstruit",
              price: "35 000 $ à 85 000 $",
              hint: "pour 350 à 1 100 pi², selon les finis choisis",
              featured: true,
              includes: [
                "Isolant, pare-vapeur et gypse neufs",
                "Plancher neuf posé",
                "Portes, moulures et peinture",
              ],
            },
            {
              title: "Fournaise électrique",
              price: "12 000 $ à 21 000 $",
              hint: "à ajouter si l'eau a atteint l'appareil",
              includes: [
                "Ancienne fournaise retirée",
                "Appareil neuf branché et mis en marche",
              ],
            },
            {
              title: "Grand sous-sol complet",
              price: "100 000 $ et plus",
              hint: "avec salle de bain et escalier refait",
              includes: [
                "Salle de bain complète",
                "Escalier refait",
                "Toute la surface finie",
              ],
            },
          ],
          note: "Prix avant taxes, tirés de nos soumissions de 2026 dans l'Ouest-de-l'Île. Le prix exact est écrit après la visite.",
          action: {
            label: "Demander une évaluation",
            href: "/contact",
            variant: "primary",
          },
        },
      },
    },
    {
      id: "infiltration",
      content: {
        type: "grid",
        variant: "link-cards-compact",
        props: {
          heading: "Votre toiture coule encore ?",
          columns: "2",
          items: [
            {
              title: "Réparation de toiture avec RCVN",
              href: "https://rcvn.ca/services/reparation-de-toiture",
              description: "Contactez directement l’autre entreprise. Vos coordonnées ne lui sont pas transmises automatiquement."
            },
            {
              title: "Toit qui coule : les gestes à poser",
              href: "https://rcvn.ca/guides/toit-qui-coule",
              description: "Le guide de RCVN, même en hiver."
            },
            {
              title: "Glace au bord du toit",
              href: "https://rcvn.ca/guides/barrage-de-glace",
              description: "Comment l’eau passe sous les bardeaux."
            },
            {
              title: "Reconstruction du sous-sol après un dégât d’eau",
              href: "/blogue/sous-sol-apres-degat-eau"
            }
          ]
        }
      }
    },
    {
      id: "faq",
      content: {
        type: "faq",
        variant: "accordion",
        props: {
          heading: "Questions sur la reconstruction après sinistre",
          items: [
            {
              q: "Combien coûte reconstruire un sous-sol après un dégât d'eau ?",
              a: "Nos soumissions de 2026 dans l'Ouest-de-l'Île allaient de 35 000 $ à 85 000 $ avant taxes pour 350 à 1 100 pi², selon les finis. Si l'eau a atteint la fournaise électrique, ajoutez de 12 000 $ à 21 000 $. Un grand sous-sol avec salle de bain et escalier refait dépasse 100 000 $.",
            },
            {
              q: "Faites-vous le pompage et l'assèchement ?",
              a: "Non. L'urgence, le pompage et la décontamination reviennent à des firmes spécialisées, souvent envoyées par l'assureur. On prend la suite quand les lieux sont secs.",
            },
            {
              q: "Travaillez-vous avec mon assureur ?",
              a: "On remet la liste des dommages, le prix détaillé et les photos dont votre réclamation a besoin, et on répond à l'expert. Vous restez l'assuré et la personne au dossier.",
            },
            {
              q: "Puis-je choisir mon entrepreneur après un sinistre ?",
              a: "En général oui, même si l'assureur suggère des entreprises de son réseau. Vérifiez votre police. On fournit les documents nécessaires pour que notre prix soit comparé.",
            },
            {
              q: "Et si vous découvrez d'autres dommages ?",
              a: "C'est fréquent derrière un mur inondé. On photographie, on chiffre par écrit et on vous laisse ajouter à votre réclamation avant de continuer.",
            },
            {
              q: "Un tuyau gelé a éclaté chez moi, que faire ?",
              a: "Fermez l'entrée d'eau principale et coupez le courant si l'eau approche des prises. Appelez un plombier, puis votre assureur. Selon CAA-Québec, la plupart des polices couvrent les dommages causés par le gel, mais pas la facture du plombier. Une fois les lieux asséchés, on ouvre les murs mouillés et on reconstruit.",
            },
            {
              q: "Mon assurance couvre-t-elle un refoulement d'égout ?",
              a: "Seulement si votre police comprend l'avenant pour les dommages par l'eau du sol et des égouts, selon CAA-Québec. Vérifiez-le avec votre assureur avant les travaux. Après le nettoyage par une firme spécialisée, on reconstruit le sous-sol et on vous remet le prix ligne par ligne.",
            },
            {
              q: "Faut-il un permis pour reconstruire ?",
              a: "Souvent. Dès que la reconstruction touche la structure, déplace la plomberie ou refait un sous-sol habitable, la ville l'exige. On valide et on dépose la demande.",
            },
          ],
        },
      },
    },
    zoneLinksBlock("fr", "Reconstruction après sinistre dans votre ville"),
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "Faites évaluer les dommages chez vous",
          intro:
            "On constate les dommages, on monte le devis, puis on reconstruit sous un seul contrat.",
          service: "apres-sinistre",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
