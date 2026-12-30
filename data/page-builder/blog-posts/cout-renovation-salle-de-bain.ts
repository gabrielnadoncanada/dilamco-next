// Article : prix d'une rénovation de salle de bain (requêtes « prix rénovation
// salle de bain », « combien coûte une salle de bain », « rénovation salle de
// bain Pierrefonds prix », où soumissionrenovation.ca sort en tête).
// Notre angle : les fourchettes déjà publiées sur /services/renovation/salle-de-bain,
// expliquées poste par poste, avec des sources officielles. Aucune soumission
// inventée : pas de soumission de salle de bain ventilée dans le code.
//
// Faits et sources (consultés le 2026-12-13) :
// - Fourchettes et contenu des trois formules : data/page-builder/renovation-pages/
//   salle-de-bain.ts (salle d'eau à partir de 10 000 $ ; complète 15 000 $ à
//   35 000 $ ; douche de plain-pied près de 35 000 $ ; « le prix change si la
//   plomberie se déplace et selon la céramique choisie »). Même fourchette
//   15 000 $ à 35 000 $ sur space-pages/salle-de-bain.ts et landing-pages/construction.ts.
// - Membrane, ventilation vers l'extérieur, bois pourri fréquent après vingt ans,
//   douche sans seuil (plancher abaissé entre les poutres ou dalle entaillée),
//   drain linéaire, verre trempé sur mesure, permis pour déplacer la plomberie ou
//   ajouter une salle de bain : même page service (FAQ et tuiles de prix).
// - Montréal (montreal.ca/demarches/renover-linterieur-dun-batiment) : remplacer
//   un évier ou un bain sans permis ; la Ville ne délivre plus de permis de
//   plomberie (règles provinciales, RBQ) ; permis si dimensions, division ou
//   usage des pièces changent ; plans d'ingénieur si la structure est touchée.
// - Plomberie : licence CMMTQ ; électricité : licence CMEQ (RBQ, « Ce que la RBQ
//   ne fait pas »).
// - Taxes : TPS 5 % + TVQ 9,975 % (Revenu Québec).
// - Soumissions : montants avant taxes, taxes à part (cf. cout-renovation-cuisine.ts,
//   confirmé par Sean Diffley le 2026-10-08).

import type { BlogPost } from "@/features/blog/model";

export const post: BlogPost = {
  slug: "cout-renovation-salle-de-bain",
  locale: "fr",
  category: "budget",
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-30",
  title: "Combien coûte une rénovation de salle de bain au Québec en 2026",
  metaTitle: "Rénovation de salle de bain au Québec : prix 2026",
  description:
    "Rénovation de salle de bain en 2026 : salle d'eau dès 10 000 $, salle de bain complète de 15 000 $ à 35 000 $. Ce qui fait bouger le prix, poste par poste.",
  excerpt:
    "Nos trois fourchettes de prix, ce que chacune comprend et les décisions qui font passer une salle de bain de 15 000 $ à 35 000 $.",
  cover: {
    src: "/images/realisations/salle-de-bain-douche-italienne-verre-01.webp",
    alt: "Salle de bain rénovée avec douche vitrée de plain-pied",
  },
  body: [
    {
      type: "callout",
      title: "En bref",
      items: [
        "Salle d'eau, sans douche ni bain : **à partir de 10 000 $**.",
        "Salle de bain complète refaite au même endroit : **15 000 $ à 35 000 $**.",
        "Douche de plain-pied, sans seuil, avec verre sur mesure : **près de 35 000 $**.",
        "Les deux choses qui font le plus bouger la facture : déplacer la plomberie et la céramique choisie.",
        "Taxes en sus : la TPS et la TVQ ajoutent 14,975 % au montant de la soumission.",
      ],
    },
    {
      type: "h2",
      text: "Quel est le prix d'une rénovation de salle de bain en 2026 ?",
      id: "prix-2026",
    },
    {
      type: "p",
      text: "Dans le Grand Montréal, refaire une salle de bain complète coûte **de 15 000 $ à 35 000 $** en 2026 quand la douche, le bain et la vanité restent au même endroit. Une salle d'eau démarre à **10 000 $**. Une douche de plain-pied avec drain linéaire et paroi de verre se situe **près de 35 000 $**.",
    },
    {
      type: "p",
      text: "Ce sont les fourchettes que nous publions sur notre page de [rénovation de salle de bain](/services/renovation/salle-de-bain). Elles comprennent la main-d'œuvre, la plomberie, l'électricité, la céramique et la vanité. Le montant exact de votre projet vient après une visite, dans une soumission écrite.",
    },
    {
      type: "table",
      caption: "Nos trois formules de salle de bain. Le prix ferme est fixé après la visite.",
      head: ["Formule", "Prix indicatif", "Travaux compris"],
      rows: [
        [
          "Salle d'eau",
          "à partir de 10 000 $",
          "Toilette et lavabo, plomberie laissée en place, céramique au sol, vanité et éclairage.",
        ],
        [
          "Salle de bain complète",
          "15 000 $ à 35 000 $",
          "Douche, bain et vanité. Membrane, plomberie et ventilation refaites, céramique au sol et aux murs.",
        ],
        [
          "Douche de plain-pied",
          "près de 35 000 $",
          "Plancher abaissé sous la douche, drain linéaire, pente calculée, verre trempé fait sur mesure.",
        ],
      ],
    },
    {
      type: "h2",
      text: "Pourquoi l'écart va-t-il de 15 000 $ à 35 000 $ ?",
      id: "ecart-de-prix",
    },
    {
      type: "p",
      text: "L'écart vient surtout de deux décisions : garder les drains à leur place ou les déplacer, et le type de céramique posée sur les murs. La taille de la pièce compte moins qu'on le croit, parce qu'une petite salle de bain demande les mêmes corps de métier qu'une grande.",
    },
    {
      type: "p",
      text: "Une salle de bain refaite au même endroit, avec une céramique courante, se tient dans le bas de la fourchette. Le haut de la fourchette correspond aux pièces où l'on déplace la douche, où l'on pose de grands carreaux du plancher au plafond, ou où l'on ajoute une niche, un banc et une robinetterie encastrée.",
    },
    {
      type: "table",
      head: ["Décision", "Effet sur le prix", "Pourquoi"],
      rows: [
        [
          "Déplacer la douche, le bain ou la toilette",
          "Hausse marquée",
          "Il faut ouvrir le plancher, refaire les drains et les évents, et souvent demander un permis.",
        ],
        [
          "Céramique sur tous les murs",
          "Hausse marquée",
          "Plus de surface à imperméabiliser, à poser et à jointoyer, surtout en grand format.",
        ],
        [
          "Douche sans seuil",
          "Hausse forte",
          "On abaisse le plancher entre les poutres ou on entaille la dalle pour loger le drain et la pente.",
        ],
        [
          "Paroi de verre sur mesure",
          "Hausse moyenne",
          "Le verre trempé se mesure après la céramique et se fabrique à la pièce.",
        ],
        [
          "Garder le bain existant",
          "Baisse",
          "Moins de démolition et de plomberie, à condition que le bain soit en bon état.",
        ],
      ],
    },
    {
      type: "h2",
      text: "Comment refaire une salle de bain avec un petit budget ?",
      id: "petit-budget",
    },
    {
      type: "p",
      text: "Visez le bas de la fourchette, soit **10 000 $** pour une salle d'eau et **15 000 $** pour une salle de bain complète, avant taxes. On y arrive en gardant la plomberie en place et en choisissant des matériaux courants. Voici où couper sans nuire à la qualité des travaux :",
    },
    {
      type: "ul",
      items: [
        "**Les drains** : laissez la douche, le bain et la toilette où ils sont.",
        "**Le bain** : gardez-le s'il est en bon état.",
        "**La céramique** : prenez un format courant et limitez-la à la douche et au plancher.",
        "**La vanité** : un modèle de dimension standard évite le sur-mesure.",
      ],
    },
    {
      type: "p",
      text: "Ne coupez pas dans la membrane ni dans la ventilation : c'est ce qui protège les murs. Pour comparer les finis, regardez trois de nos chantiers : une [douche vitrée sur la Rive-Sud](/chantiers/douche-vitree-rive-sud), une [vanité en quartz sur la Rive-Sud](/chantiers/vanite-quartz-rive-sud) et une [salle de bain avec bain autoportant à Saint-Laurent](/chantiers/salle-de-bain-saint-laurent).",
    },
    {
      type: "h2",
      text: "Que comprend une soumission de salle de bain complète ?",
      id: "contenu-soumission",
    },
    {
      type: "p",
      text: "Une soumission complète couvre cinq étapes : la démolition et la sortie des débris, la plomberie et la ventilation, l'étanchéité et la céramique, l'électricité, puis la vanité et les accessoires. Si l'un de ces postes manque, le prix paraît bas, mais la facture finale ne le sera pas.",
    },
    {
      type: "ol",
      items: [
        "**Démolition** : on retire la céramique, la baignoire ou la douche et le gypse mouillé, puis on évacue les rebuts.",
        "**Plomberie et ventilation** : drains, alimentation, robinetterie et un conduit de ventilateur qui sort dehors.",
        "**Étanchéité** : la membrane posée sous la céramique de la douche, raccordée au drain.",
        "**Céramique** : pose au sol et sur les murs, joints et scellant.",
        "**Électricité et finition** : éclairage, prise protégée, vanité, comptoir, miroir et accessoires.",
      ],
    },
    {
      type: "p",
      text: "Comparez toujours deux soumissions ligne par ligne. La membrane, le conduit du ventilateur et la sortie des débris sont les postes qu'on oublie le plus souvent, et ce sont ceux qu'on paie deux fois quand ils sont mal faits.",
    },
    {
      type: "h2",
      text: "Combien ajoutent les taxes sur une salle de bain ?",
      id: "taxes",
    },
    {
      type: "p",
      text: "La TPS de 5 % et la TVQ de 9,975 % s'ajoutent au montant avant taxes de la soumission, soit 14,975 % de plus. Sur une salle de bain de 25 000 $ avant taxes, les taxes ajoutent 3 743,75 $, pour un total de 28 743,75 $. Prévoyez-les dès le budget de départ.",
    },
    {
      type: "table",
      caption: "Calcul fait avec les taux de Revenu Québec en vigueur en 2026.",
      head: ["Montant avant taxes", "TPS et TVQ", "Total"],
      rows: [
        ["10 000 $", "1 497,50 $", "11 497,50 $"],
        ["15 000 $", "2 246,25 $", "17 246,25 $"],
        ["25 000 $", "3 743,75 $", "28 743,75 $"],
        ["35 000 $", "5 241,25 $", "40 241,25 $"],
      ],
    },
    {
      type: "h2",
      text: "Faut-il un permis pour rénover une salle de bain ?",
      id: "permis",
    },
    {
      type: "p",
      text: "À Montréal, remplacer un évier ou un bain au même endroit ne demande pas de permis. Il en faut un dès que les dimensions, la division ou l'usage des pièces changent, par exemple pour agrandir la salle de bain ou en créer une nouvelle. Si un mur porteur ou une poutre est touché, la Ville exige des plans signés par un ingénieur.",
    },
    {
      type: "p",
      text: "La Ville de Montréal ne délivre plus de permis pour la plomberie intérieure, mais les règles provinciales s'appliquent toujours. Le plombier doit détenir une licence de la CMMTQ et l'électricien une licence de la CMEQ. Ailleurs, comme à Laval ou sur la Rive-Sud, les règles varient d'une ville à l'autre : nous vérifions celles de votre adresse avant la soumission.",
    },
    {
      type: "h2",
      text: "Quels imprévus peuvent faire monter le prix ?",
      id: "imprevus",
    },
    {
      type: "p",
      text: "L'imprévu le plus courant est du bois pourri sous une ancienne douche qui fuyait depuis des années. On ne le voit qu'une fois la céramique retirée. Le deuxième est un ventilateur qui souffle dans l'entretoit au lieu de sortir dehors : il faut alors refaire le conduit jusqu'au toit ou au mur.",
    },
    {
      type: "p",
      text: "Chez nous, chaque imprévu est photographié et chiffré par écrit avant d'être réparé. Vous décidez en connaissant le montant, et le chantier reprend ensuite. Dans une maison de plus de vingt ans, prévoyez une réserve dans votre budget pour ce genre de surprise.",
    },
    {
      type: "h2",
      text: "Comment obtenir un prix ferme pour votre salle de bain ?",
      id: "prix-ferme",
    },
    {
      type: "p",
      text: "Un prix ferme exige une visite : on mesure la pièce, on regarde la plomberie sous le plancher ou au sous-sol, on vérifie où sort le ventilateur et on note la céramique que vous aimez. Vous recevez ensuite une soumission poste par poste, avant taxes, avec l'échéancier. Avant de comparer, [vérifiez la licence RBQ](/blogue/verifier-licence-rbq-entrepreneur) de chaque entrepreneur, et voyez nos [réalisations](/projets) pour situer le style.",
    },
  ],
  faq: {
    heading: "Questions sur le prix d'une salle de bain",
    items: [
      {
        q: "Peut-on refaire la douche sans toucher au reste de la pièce ?",
        a: "Oui, si la plomberie et le plancher autour sont sains. On refait alors la membrane, la céramique et la robinetterie de la douche seulement. Le prix se rapproche du bas de la fourchette.",
      },
      {
        q: "La vanité est-elle comprise dans le prix ?",
        a: "Oui. La vanité, le comptoir et la robinetterie font partie de la salle de bain complète. Le modèle que vous choisissez fait varier le total à l'intérieur de la fourchette.",
      },
      {
        q: "Peut-on utiliser la salle de bain pendant les travaux ?",
        a: "Non, la pièce est fermée du début de la démolition jusqu'à la pose de la toilette. Si c'est votre seule salle de bain, dites-le-nous à la visite pour qu'on planifie l'ordre des travaux en conséquence.",
      },
      {
        q: "Refaire la salle de bain avant de vendre, est-ce rentable ?",
        a: "Ça dépend du marché de votre secteur et de l'état du reste de la maison. Un courtier de votre quartier peut vous dire si les acheteurs paient pour une salle de bain neuve, avant que vous investissiez dans le seul but de revendre.",
      },
    ],
  },
  related: {
    heading: "Pour aller plus loin",
    items: [
      {
        title: "Rénovation de salle de bain",
        href: "/services/renovation/salle-de-bain",
        description: "Ce qu'on fait, étape par étape",
      },
      {
        title: "Vérifier une licence RBQ",
        href: "/blogue/verifier-licence-rbq-entrepreneur",
        description: "Avant de signer avec un entrepreneur",
      },
      {
        title: "Coût d'une rénovation de cuisine",
        href: "/blogue/cout-renovation-cuisine",
        description: "Deux vraies soumissions, poste par poste",
      },
      {
        title: "Nos réalisations",
        href: "/projets",
        description: "Salles de bain livrées dans le Grand Montréal",
      },
    ],
  },
  sources: [
    {
      title: "Ville de Montréal, « Rénover l'intérieur d'un bâtiment »",
      url: "https://montreal.ca/demarches/renover-linterieur-dun-batiment",
    },
    {
      title: "Régie du bâtiment du Québec, « Ce que la RBQ ne fait pas » (licences d'électricité et de plomberie)",
      url: "https://www.rbq.gouv.qc.ca/en/you-are/contractor/the-rbq-and-you/what-the-rbq-does-not-do/",
    },
    {
      title: "Régie du bâtiment du Québec, « Vérifier la licence d'un entrepreneur »",
      url: "https://www.rbq.gouv.qc.ca/vous-etes/citoyen/verifier-la-licence-dun-entrepreneur/",
    },
    {
      title: "Revenu Québec, taux de la TPS et de la TVQ",
      url: "https://www.revenuquebec.ca/fr/entreprises/taxes/tpstvh-et-tvq/perception-de-la-tps-et-de-la-tvq/calcul-des-taxes/",
    },
  ],
  budgetTool: {
    heading: "Estimez le budget de votre salle de bain",
    intro: "Choisissez la formule, cochez ce que vous prévoyez : l'outil reprend nos fourchettes publiées et ajoute les taxes.",
    labels: {
      formula: "Votre projet",
      decisions: "Ce que vous prévoyez",
      beforeTax: "Avant taxes",
      withTax: "Avec la TPS et la TVQ",
      position: "Où se situe votre projet",
      from: "à partir de",
      about: "près de",
      over: "plus de",
      to: "à",
    },
    formulas: [
      { label: "Salle d'eau", kind: "from", min: 10000, includes: "Toilette et lavabo à leur place, céramique au sol, vanité et éclairage." },
      { label: "Salle de bain complète", kind: "range", min: 15000, max: 35000, includes: "Douche, bain et vanité ; membrane, plomberie, ventilation et céramique refaites." },
      { label: "Douche de plain-pied", kind: "about", min: 35000, includes: "Douche sans seuil, drain linéaire, pente calculée et verre trempé sur mesure." },
    ],
    defaultFormula: 1,
    decisions: [
      { label: "Déplacer la douche, le bain ou la toilette", effect: "up" },
      { label: "De la céramique sur tous les murs", effect: "up" },
      { label: "Une paroi de verre faite sur mesure", effect: "up" },
      { label: "Une niche, un banc ou une robinetterie encastrée", effect: "up" },
      { label: "Garder le bain actuel, en bon état", effect: "down" },
    ],
    positions: {
      low: "Bas de la fourchette : la plomberie reste en place et la céramique est courante.",
      high: "Haut de la fourchette : chaque élément coché ajoute de la plomberie, de la pose ou du sur-mesure.",
    },
    taxRate: 0.14975,
    disclaimer: "Fourchettes indicatives tirées de nos soumissions. Le prix ferme vient après une visite, dans une soumission écrite poste par poste.",
    actions: [{ label: "Obtenir mon prix ferme", href: "/contact", variant: "paper" }],
  },
  cta: {
    heading: "Faites chiffrer votre salle de bain",
    intro: "On vient voir la pièce et on vous remet un prix poste par poste, sans frais.",
  },
};
