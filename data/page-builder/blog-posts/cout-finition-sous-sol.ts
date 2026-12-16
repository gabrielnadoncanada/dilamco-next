// Article : prix d'une finition de sous-sol (requêtes « combien coûte finir un
// sous-sol », « prix finition sous-sol 2026 », où soumissionrenovation.ca prend
// presque tous les résultats, SERP vue le 2026-12-15).
// Notre angle : les deux fourchettes déjà publiées sur /services/renovation/sous-sol,
// expliquées poste par poste. Aucun prix inventé, aucune soumission inventée.
//
// Faits et sources (consultés le 2026-12-16) :
// - Fourchettes et contenu : data/page-builder/renovation-pages/sous-sol.ts
//   (une grande pièce à partir de 25 000 $ : isolation, pare-vapeur, murs, gypse,
//   peinture, éclairage, prises ; sous-sol complet 40 000 $ à 80 000 $ : plan et
//   permis, fenêtre d'issue de secours, salle de bain raccordée au drain, plancher,
//   plafond, portes ; « réparations de drainage ou de fondation chiffrées à part »).
//   Même page : humidité vérifiée d'abord, chambre = sortie de secours (béton
//   découpé, margelle), salle de bain = dalle cassée ou pompe, viser 2 m sous plafond.
// - Sous-sol inondé : apres-sinistre.ts (35 000 $ à 85 000 $ pour 350 à 1 100 pi²).
// - Montréal (montreal.ca/demarches/renover-linterieur-dun-batiment) : permis si
//   dimensions, division ou usage des pièces changent.
// - Montréal, clapets antiretour obligatoires sur les appareils de plomberie,
//   accès à garder (montreal.ca, mis à jour le 15 juillet 2025).
// - Taxes : TPS 5 % + TVQ 9,975 % (Revenu Québec).

import type { BlogPost } from "@/features/blog/model";

export const post: BlogPost = {
  slug: "cout-finition-sous-sol",
  locale: "fr",
  category: "budget",
  publishedAt: "2026-12-16",
  title: "Combien coûte finir un sous-sol en 2026",
  metaTitle: "Prix d'une finition de sous-sol en 2026",
  description:
    "Finir un sous-sol en 2026 : une grande pièce dès 25 000 $, un sous-sol complet de 40 000 $ à 80 000 $. Ce qui fait varier le prix, poste par poste.",
  excerpt:
    "Nos deux fourchettes pour un sous-sol fini, ce qu'elles comprennent et les choix qui font passer la facture de 40 000 $ à 80 000 $.",
  cover: {
    src: "/images/generated/spaces/space-sous-sol-cinema-01.webp",
    alt: "Sous-sol fini aménagé en salle de cinéma maison",
  },
  body: [
    {
      type: "callout",
      title: "En bref",
      items: [
        "Une grande pièce ouverte, sans chambre ni salle de bain : **à partir de 25 000 $**.",
        "Un sous-sol complet avec chambre, salle de bain et rangement : **40 000 $ à 80 000 $**.",
        "Le drainage et les fissures de fondation se règlent avant, et se chiffrent à part.",
        "Ce qui coûte le plus : la salle de bain sous la dalle et la fenêtre d'issue de secours.",
        "Taxes en sus : comptez 14,975 % de plus pour la TPS et la TVQ.",
      ],
    },
    {
      type: "h2",
      text: "Quel est le prix pour finir un sous-sol en 2026 ?",
      id: "prix-2026",
    },
    {
      type: "p",
      text: "Dans le Grand Montréal, finir un sous-sol coûte **à partir de 25 000 $** pour une seule grande pièce, et **de 40 000 $ à 80 000 $** pour un sous-sol complet avec une chambre, une salle de bain et du rangement. Ces deux fourchettes sont celles de notre page de [finition de sous-sol](/services/renovation/sous-sol).",
    },
    {
      type: "p",
      text: "Elles supposent un sous-sol sec. Si l'eau entre par une fissure ou si le drain est bouché, la correction passe en premier et s'ajoute au prix. Le montant ferme de votre projet vient après une visite, dans une soumission écrite.",
    },
    {
      type: "table",
      caption: "Nos deux formules de sous-sol fini. Le prix ferme est fixé après la visite.",
      head: ["Formule", "Prix indicatif", "Travaux compris"],
      rows: [
        [
          "Une grande pièce",
          "à partir de 25 000 $",
          "Isolation et pare-vapeur, murs, gypse et peinture, éclairage et prises de courant.",
        ],
        [
          "Sous-sol complet",
          "40 000 $ à 80 000 $",
          "Plan et permis, fenêtre d'issue de secours, salle de bain branchée au drain, plancher, plafond et portes.",
        ],
      ],
    },
    {
      type: "h2",
      text: "Pourquoi un sous-sol complet va-t-il de 40 000 $ à 80 000 $ ?",
      id: "ecart-de-prix",
    },
    {
      type: "p",
      text: "Deux postes creusent l'écart : la salle de bain et la chambre. Une salle de bain au sous-sol se raccorde au drain principal, soit en cassant la dalle pour couler par gravité, soit avec une pompe quand le drain est trop haut. Une chambre exige une sortie de secours, ce qui veut souvent dire découper la fondation et poser une margelle.",
    },
    {
      type: "p",
      text: "La superficie, la hauteur du plafond et les finis choisis font le reste. Un plafond bas oblige parfois à déplacer des conduits pour garder environ 2 m sous le plafond fini.",
    },
    {
      type: "table",
      head: ["Décision", "Effet sur le prix", "Pourquoi"],
      rows: [
        [
          "Ajouter une salle de bain",
          "Hausse forte",
          "Il faut casser la dalle pour le drain ou poser une pompe, puis ventiler et faire inspecter.",
        ],
        [
          "Ajouter une chambre",
          "Hausse marquée",
          "La fenêtre de secours demande souvent une découpe dans le béton et une margelle à l'extérieur.",
        ],
        [
          "Plafond trop bas",
          "Hausse moyenne",
          "On déplace des conduits et on choisit un plancher mince pour gagner quelques centimètres.",
        ],
        [
          "Une seule pièce ouverte",
          "Baisse",
          "Moins de murs, pas de plomberie à ajouter et aucune découpe dans la fondation.",
        ],
      ],
    },
    {
      type: "h2",
      text: "Que comprend une soumission de sous-sol fini ?",
      id: "contenu-soumission",
    },
    {
      type: "p",
      text: "Une soumission sérieuse suit l'ordre du chantier. Si une étape manque, le prix semble bas au départ et monte en cours de route.",
    },
    {
      type: "ol",
      items: [
        "**Diagnostic d'humidité** : la dalle, les murs, les traces d'eau, le drain et la pompe.",
        "**Réparations** : fissures scellées et drainage corrigé, chiffrés sur des lignes séparées.",
        "**Plan et permis** : le plan des pièces et la demande déposée à la ville.",
        "**Isolation et divisions** : isolant contre le béton, murs montés en retrait, fils passés, puis l'inspection.",
        "**Finition** : gypse, plafond, plancher adapté au béton, portes, moulures et peinture.",
      ],
    },
    {
      type: "p",
      text: "Comparez les soumissions ligne par ligne. Les postes qui disparaissent le plus souvent d'un prix trop bas sont le diagnostic d'humidité, l'isolant contre le béton et le permis.",
    },
    {
      type: "h2",
      text: "Combien ajoutent les taxes sur un sous-sol fini ?",
      id: "taxes",
    },
    {
      type: "p",
      text: "La TPS de 5 % et la TVQ de 9,975 % s'ajoutent au montant avant taxes, soit 14,975 % de plus. Pour un sous-sol complet de 60 000 $ avant taxes, comptez 8 985 $ de taxes, pour un total de 68 985 $.",
    },
    {
      type: "table",
      caption: "Taux de TPS et de TVQ publiés par Revenu Québec, en vigueur en 2026.",
      head: ["Montant avant taxes", "TPS et TVQ", "Total"],
      rows: [
        ["25 000 $", "3 743,75 $", "28 743,75 $"],
        ["40 000 $", "5 990 $", "45 990 $"],
        ["60 000 $", "8 985 $", "68 985 $"],
        ["80 000 $", "11 980 $", "91 980 $"],
      ],
    },
    {
      type: "h2",
      text: "Faut-il un permis pour finir un sous-sol ?",
      id: "permis",
    },
    {
      type: "p",
      text: "Oui, dans la plupart des villes, parce qu'un sous-sol brut devient un espace habitable. À Montréal, le permis est exigé dès que la division ou l'usage des pièces change, ce qui est le cas quand on ajoute une chambre ou une salle familiale. On prépare le plan et on dépose la demande.",
    },
    {
      type: "p",
      text: "Montréal exige aussi des clapets antiretour sur les appareils de plomberie pour bloquer les refoulements d'égout, et recommande de les garder faciles d'accès. Avant de poser les nouveaux planchers, assurez-vous que chaque clapet reste accessible pour son entretien.",
    },
    {
      type: "h2",
      text: "Et si le sous-sol a déjà pris l'eau ?",
      id: "sous-sol-inonde",
    },
    {
      type: "p",
      text: "Un sous-sol inondé se reconstruit autrement : il faut d'abord assécher, enlever les finis mouillés et trouver la cause. Selon nos soumissions de 2026 dans l'Ouest-de-l'Île, reconstruire un sous-sol de 350 à 1 100 pi² coûte de 35 000 $ à 85 000 $. Les étapes sont détaillées dans notre article sur le [sous-sol après un dégât d'eau](/blogue/sous-sol-apres-degat-eau) et sur la page [rénovation après sinistre](/services/renovation/apres-sinistre).",
    },
    {
      type: "h2",
      text: "Comment obtenir un prix ferme pour votre sous-sol ?",
      id: "prix-ferme",
    },
    {
      type: "p",
      text: "On commence par la visite : on cherche les traces d'humidité, on mesure la hauteur sous les poutres et on repère le drain principal et la boîte électrique. Vous recevez ensuite une soumission poste par poste, avant taxes. Avant de signer avec qui que ce soit, [vérifiez sa licence RBQ](/blogue/verifier-licence-rbq-entrepreneur).",
    },
  ],
  faq: {
    heading: "Questions sur le prix d'un sous-sol fini",
    items: [
      {
        q: "Une chambre au sous-sol coûte-t-elle plus cher qu'une salle familiale ?",
        a: "Oui, parce qu'une chambre a besoin d'une sortie de secours. Si aucune fenêtre existante ne convient, il faut agrandir l'ouverture dans le béton et creuser une margelle, ce qui pousse le projet vers le haut de la fourchette.",
      },
      {
        q: "Le plancher est-il compris dans le prix ?",
        a: "Oui, dans le sous-sol complet. On choisit un revêtement qui supporte le contact avec le béton. Le modèle retenu fait varier le total à l'intérieur de la fourchette.",
      },
      {
        q: "Combien de temps durent les travaux ?",
        a: "Ça dépend surtout du délai de la ville pour le permis et des réparations à faire avant d'isoler. On vous donne l'échéancier avec la soumission, une fois la visite faite.",
      },
      {
        q: "Les réparations de fondation sont-elles incluses ?",
        a: "Non. Les fissures et le drainage sont chiffrés à part, après le diagnostic. On ne finit jamais un sous-sol par-dessus un problème d'eau.",
      },
    ],
  },
  related: {
    heading: "Pour aller plus loin",
    items: [
      {
        title: "Finition de sous-sol",
        href: "/services/renovation/sous-sol",
        description: "Ce qu'on fait, du diagnostic à la peinture",
      },
      {
        title: "Sous-sol après un dégât d'eau",
        href: "/blogue/sous-sol-apres-degat-eau",
        description: "L'ordre des étapes après une inondation",
      },
      {
        title: "Coût d'une rénovation de salle de bain",
        href: "/blogue/cout-renovation-salle-de-bain",
        description: "Nos fourchettes, poste par poste",
      },
      {
        title: "Vérifier une licence RBQ",
        href: "/blogue/verifier-licence-rbq-entrepreneur",
        description: "Avant de signer avec un entrepreneur",
      },
    ],
  },
  sources: [
    {
      title: "Ville de Montréal, « Rénover l'intérieur d'un bâtiment »",
      url: "https://montreal.ca/demarches/renover-linterieur-dun-batiment",
    },
    {
      title: "Ville de Montréal, « Clapet antiretour : la clé pour prévenir refoulement d'égout et inondation »",
      url: "https://montreal.ca/articles/clapet-antiretour-la-cle-pour-prevenir-refoulement-degout-et-inondation-27249",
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
    heading: "Estimez le budget de votre sous-sol",
    intro: "Choisissez une formule et cochez vos projets : l'outil part de nos deux fourchettes publiées et calcule les taxes.",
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
      { label: "Une grande pièce", kind: "from", min: 25000, includes: "Isolation, pare-vapeur, murs, gypse, peinture, éclairage et prises, sans chambre ni salle de bain." },
      { label: "Sous-sol complet", kind: "range", min: 40000, max: 80000, includes: "Plan et permis, fenêtre de secours, salle de bain branchée au drain, plancher, plafond et portes." },
    ],
    defaultFormula: 1,
    decisions: [
      { label: "Une salle de bain sous la dalle", effect: "up" },
      { label: "Une chambre avec fenêtre de secours", effect: "up" },
      { label: "Des conduits à déplacer pour gagner en hauteur", effect: "up" },
      { label: "Une seule grande pièce, sans divisions", effect: "down" },
    ],
    positions: {
      low: "Bas de la fourchette : peu de divisions, pas de plomberie à ajouter et un plafond assez haut.",
      high: "Haut de la fourchette : chaque élément coché ajoute de la plomberie, du béton à couper ou des conduits à déplacer.",
    },
    taxRate: 0.14975,
    disclaimer: "Fourchettes indicatives tirées de nos soumissions. Drainage et fondation en sus. Le prix ferme vient après une visite, dans une soumission écrite.",
    actions: [{ label: "Obtenir mon prix ferme", href: "/contact", variant: "paper" }],
  },
  cta: {
    heading: "Faites chiffrer votre sous-sol",
    intro: "On vérifie l'humidité et la hauteur, puis on vous remet un prix poste par poste, sans frais.",
  },
};
