import type { PageTemplateData } from "@/features/page-builder";
import { zoneLinksBlock } from "./zone-links";
import { SITE } from "@/seo/schema/site";

// Licence RBQ 8306-0806-27 : sous-catégorie 7 « Isolation, étanchéité,
// couvertures et revêtement extérieur » (registre RBQ, voir public/llms.txt).
// Aucun prix publié : pas de soumission de toiture fournie par Sean.
export const renovationToiturePage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Réfection de toiture dans l'Ouest-de-l'Île",
    description:
      "Réfection de toiture en bardeaux ou toit plat, isolation de l'entretoit, soffites et gouttières, par un entrepreneur licencié RBQ dans l'Ouest-de-l'Île.",
    path: "/services/renovation/toiture",
    ogAlt: "Maison de l'Ouest-de-l'Île avec une toiture neuve en bardeaux",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Services", url: SITE.url + "/services" },
    { name: "Rénovation", url: SITE.url + "/services/renovation" },
    {
      name: "Toiture",
      url: SITE.url + "/services/renovation/toiture",
    },
  ],
  service: {
    name: "Réfection de toiture",
    description:
      "Réfection de toitures en bardeaux d'asphalte et de toits plats en membrane, réparation du pontage, isolation et ventilation de l'entretoit, soffites, fascias, gouttières et solins, par un entrepreneur général titulaire de la sous-catégorie RBQ 7 (couvertures).",
    url: SITE.url + "/services/renovation/toiture",
    serviceType: "Réfection de toiture",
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
          heading: "Réfection de toiture et d'entretoit dans l'Ouest-de-l'Île",
          description:
            "On répare le pontage, on refait l'étanchéité et on règle la ventilation de l'entretoit dans le même chantier.",
          actions: [
            {
              label: "Demander une soumission",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Rénovation clé en main",
              href: "/services/renovation",
              variant: "ghost",
            },
          ],
          badges: ["Licence RBQ couvertures"],
          image: {
            src: "/images/generated/renovation/renovation-toiture-hero-01.webp",
            alt: "Maison à paliers avec une toiture neuve en bardeaux gris",
          },
          imageSide: "left",
          caption: "Pierrefonds, Kirkland, Beaconsfield et environs",
        },
      },
    },
    {
      id: "travaux",
      content: {
        type: "grid",
        variant: "icon-cards-bullets",
        props: {
          heading: "Les travaux de toiture qu'on fait",
          columns: "2",
          items: [
            {
              title: "Toit en bardeaux",
              icon: "roof",
              bullets: [
                "On retire les vieux bardeaux jusqu'au pontage",
                "On remplace le contreplaqué mou ou pourri",
                "On pose la membrane en bordure, la sous-couche et les bardeaux",
              ],
            },
            {
              title: "Toit plat",
              icon: "layers",
              bullets: [
                "On refait les toits plats en membrane élastomère",
                "On corrige les pentes et les drains de toit",
                "On pose un revêtement blanc là où la ville l'exige",
              ],
            },
            {
              title: "Entretoit",
              icon: "snowflake",
              bullets: [
                "On ajoute de l'isolant soufflé",
                "On dégage les soffites et on ajoute des évents",
                "On scelle les fuites d'air du plafond",
              ],
            },
            {
              title: "Soffites, gouttières et solins",
              icon: "brickWall",
              bullets: [
                "On remplace les soffites, les fascias et les gouttières",
                "On refait les solins autour des cheminées et des murs",
                "On répare le revêtement extérieur abîmé près du toit",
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
          heading: "Comment on refait votre toiture",
          steps: [
            {
              number: "1",
              title: "Inspection",
              description:
                "On monte sur le toit et dans l'entretoit pour voir l'état réel.",
            },
            {
              number: "2",
              title: "Prix écrit",
              description:
                "Le prix précise aussi ce qu'on fait si le pontage est abîmé.",
            },
            {
              number: "3",
              title: "Arrachage et pontage",
              description:
                "On enlève l'ancien revêtement et on remplace le bois abîmé.",
            },
            {
              number: "4",
              title: "Étanchéité et pose",
              description:
                "Membrane, sous-couche et solins, puis bardeaux ou membrane de toit plat.",
            },
            {
              number: "5",
              title: "Vérification finale",
              description:
                "On vérifie les évents et les solins, puis on nettoie le terrain.",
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
          heading: "Réparer ou refaire toute la toiture",
          intro:
            "Une fuite ne veut pas toujours dire une toiture à refaire. Ces signes nous aident à trancher.",
          items: [
            {
              title: "Bardeaux recourbés ou granules dans les gouttières",
              description: "le revêtement arrive en fin de vie.",
            },
            {
              title: "Taches au plafond ou bois noirci dans l'entretoit",
              description: "l'eau ou la condensation entre déjà.",
            },
            {
              title: "Glaçons épais au bord du toit",
              description: "la chaleur s'échappe par l'entretoit, l'isolation est à revoir.",
            },
            {
              title: "Une seule zone abîmée après une tempête",
              description: "une réparation peut suffire, avec des photos pour l'assurance.",
            },
          ],
          actions: [
            {
              label: "Voir l'après sinistre",
              href: "/services/renovation/apres-sinistre",
              variant: "ghost",
            },
            {
              label: "Demander une soumission",
              href: "/contact",
              variant: "primary",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-toiture-approach-01.webp",
            alt: "Toit en cours de réfection avec membrane posée en bordure",
          },
        },
      },
    },
    {
      id: "guides-rcvn",
      content: {
        type: "grid",
        variant: "link-cards-compact",
        props: {
          heading: "Guides de toiture de RCVN",
          intro: "RCVN est une autre entreprise, un couvreur de la Rive-Nord et de la Rive-Sud.",
          columns: "2",
          items: [
            {
              title: "Barrage de glace : causes et solutions",
              href: "https://rcvn.ca/guides/barrage-de-glace",
              description: "Quoi faire quand la glace est déjà là.",
            },
            {
              title: "Ventilation de toiture et d'entretoit",
              href: "https://rcvn.ca/guides/ventilation-toiture",
              description: "Le ratio du Code, les entrées et les sorties d'air.",
            },
            {
              title: "Durée de vie d'une toiture en bardeaux",
              href: "https://rcvn.ca/guides/duree-de-vie-toiture-bardeau",
              description: "Trois pattes ou architectural, et les signes d'usure.",
            },
            {
              title: "Prix d'une toiture en bardeaux au Québec",
              href: "https://rcvn.ca/guides/prix-refaire-toiture",
              description: "Calculateur de surface et prix publiés.",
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
          heading: "Questions sur la réfection de toiture",
          items: [
            {
              q: "Combien coûte une réfection de toiture ?",
              a: "Le prix dépend de la surface, de la pente, du nombre de couches à enlever et de l'état du pontage. Un toit plat en membrane coûte généralement plus au pied carré que des bardeaux. On chiffre par écrit après l'inspection.",
            },
            {
              q: "Combien de temps dure une toiture en bardeaux ?",
              a: "Environ 15 à 25 ans, selon la qualité du bardeau, la pente et la ventilation. Un entretoit mal ventilé chauffe les bardeaux par en dessous et raccourcit leur durée de vie.",
            },
            {
              q: "Faut-il un permis pour refaire sa toiture ?",
              a: "Ça dépend de la ville et des travaux. Changer le matériau, la pente ou la structure du toit en demande presque toujours un. On vérifie les règles de votre ville avant de commencer.",
            },
            {
              q: "Pourquoi des glaçons se forment au bord de mon toit ?",
              a: "La chaleur de la maison fait fondre la neige sur le toit, puis l'eau regèle au bord, plus froid. On ajoute de l'isolant, on ventile l'entretoit et on scelle les fuites d'air du plafond.",
            },
            {
              q: "Mon assurance paie-t-elle une toiture endommagée ?",
              a: "Elle couvre en général les dommages soudains, comme des bardeaux arrachés par le vent, mais pas l'usure. On documente les dégâts en photos pour votre réclamation.",
            },
          ],
        },
      },
    },
    zoneLinksBlock("fr", "Réfection de toiture dans votre ville"),
    {
      id: "cta",
      content: {
        type: "cta",
        variant: "band-quick-form",
        props: {
          heading: "Une toiture à refaire ou une fuite à régler ?",
          intro:
            "On inspecte le toit et l'entretoit, puis vous recevez un prix écrit.",
          service: "toiture",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
