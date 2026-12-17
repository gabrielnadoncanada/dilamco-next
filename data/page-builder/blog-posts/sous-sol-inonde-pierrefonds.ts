// Article local : sous-sol inondé à Pierrefonds-Roxboro (rivière des Prairies).
// Requêtes visées : « flood damage rebuild Pierrefonds », « sous-sol inondé
// Pierrefonds », « reconstruction après inondation Roxboro ». Ajouté le
// 2026-12-17 (plan GEO : ChatGPT écartait Dilamco sur « general contractor
// Pierrefonds »).
// Sources consultées le 2026-12-17 :
// - Ville de Montréal, « Crue printanière – Pierrefonds-Roxboro » (mise à jour
//   26 juin 2026 ; secteurs inondés en 2017 et 2019 à risque ; pas de distribution
//   systématique de sacs de sable ; palettes seulement si le PPI est activé ;
//   311 pour se loger en cas d'évacuation) :
//   https://montreal.ca/articles/crue-printaniere-pierrefonds-roxboro-4810
// - Ville de Montréal, « Clapet antiretour : la clé pour prévenir refoulement
//   d'égout et inondation » (obligatoire, règlement 11-010 ; vérifier deux fois
//   par an ; plombier membre de la CMMTQ ; certificat de conformité ; Rénoplex) :
//   https://montreal.ca/articles/clapet-antiretour-la-cle-pour-prevenir-refoulement-degout-et-inondation-27249
// - Gouvernement du Québec, « Vérifier si une propriété est en zone inondable »
//   (carte interactive par adresse ou numéro de lot) :
//   https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/eau/zones-inondables-mobilite-rives-littoral/verifier-propriete
// Prix : soumissions Dilamco après la crue de juin 2026 (déjà publiées sur la page
// zone Pierrefonds-Roxboro). Comptoir des permis : page zone (sources en tête).

import type { BlogPost } from "@/features/blog/model";

export const post: BlogPost = {
  slug: "sous-sol-inonde-pierrefonds",
  locale: "fr",
  category: "sinistre",
  publishedAt: "2026-12-17",
  title: "Sous-sol inondé à Pierrefonds-Roxboro : rebâtir près de la rivière des Prairies",
  metaTitle: "Sous-sol inondé à Pierrefonds-Roxboro : reconstruction",
  description:
    "Reconstruire un sous-sol inondé à Pierrefonds-Roxboro : zone inondable, clapet obligatoire, permis de l'arrondissement et prix après la crue de 2026.",
  excerpt:
    "Ce qui change quand le sous-sol à rebâtir est à Pierrefonds ou à Roxboro, près de la rivière des Prairies.",
  cover: {
    src: "/images/generated/services/service-renovation-project-02.webp",
    alt: "Reconstruction d'un sous-sol après un dégât d'eau à Pierrefonds-Roxboro",
  },
  body: [
    {
      type: "callout",
      title: "En bref",
      items: [
        "Vérifiez d'abord si l'adresse est en zone inondable : la carte du Québec répond par adresse.",
        "À Montréal, le clapet antiretour est obligatoire (règlement 11-010).",
        "Dilamco, entrepreneur général licencié RBQ 8306-0806-27, a son bureau rue Larocque, dans l'arrondissement.",
      ],
    },
    {
      type: "h2",
      text: "Pourquoi Pierrefonds-Roxboro est un cas à part",
    },
    {
      type: "p",
      text: "La rivière des Prairies borde l'arrondissement. Selon la Ville de Montréal, les secteurs inondés par la rivière, par la nappe phréatique ou par le sous-sol en 2017 et en 2019 peuvent être inondés de nouveau. Un sous-sol refait ici doit donc supporter une autre crue, pas seulement un refoulement d'égout.",
    },
    {
      type: "p",
      text: "Pendant une crue, l'arrondissement ne distribue pas de sacs de sable à tout le monde : chaque propriétaire se procure son matériel. Des palettes sont livrées seulement dans les secteurs où le plan particulier d'intervention (PPI) est activé.",
    },
    {
      type: "h2",
      text: "Avant de rebâtir : trois vérifications locales",
    },
    {
      type: "ol",
      items: [
        "**La zone inondable.** La carte interactive du gouvernement du Québec dit, par adresse ou numéro de lot, si la propriété est en zone inondable. La réponse change ce qu'on peut refaire et avec quels matériaux.",
        "**Le clapet antiretour.** Le règlement 11-010 de Montréal l'exige sur chaque appareil de plomberie du sous-sol. La Ville conseille de le vérifier deux fois par an et de le laisser accessible, donc pas sous le nouveau plancher.",
        "**La cause de l'eau.** Rivière, nappe phréatique, refoulement ou fissure : chaque cause a sa correction, et on la règle avant de refermer un mur.",
      ],
    },
    {
      type: "h2",
      text: "Le permis à l'arrondissement",
    },
    {
      type: "p",
      text: "Refaire un sous-sol habitable demande souvent un permis, surtout si la plomberie bouge. À Pierrefonds-Roxboro, il se demande au comptoir des permis du 13665, boulevard de Pierrefonds. Pour la plomberie, la Ville demande un plombier membre de la CMMTQ et un certificat de conformité avec la facture.",
    },
    {
      type: "h2",
      text: "Ce que coûte la reconstruction ici",
    },
    {
      type: "p",
      text: "Pour des sous-sols de 350 à 1 100 pi² touchés par la crue de juin 2026, nos soumissions se situaient entre 35 000 $ et 85 000 $, taxes en sus. Le total dépasse 100 000 $ quand il faut aussi changer la fournaise ou ajouter une salle de bain. Les étapes générales, de l'assèchement à la réclamation, sont détaillées dans notre article sur le [sous-sol après un dégât d'eau](/blogue/sous-sol-apres-degat-eau).",
    },
    {
      type: "p",
      text: "Pour un immeuble de cinq logements ou moins, le programme Rénoplex de la Ville peut subventionner des travaux de protection contre les inondations de 500 $ et plus, selon la valeur de la propriété.",
    },
    {
      type: "h2",
      text: "Matériaux pour un sous-sol riverain",
    },
    {
      type: "ul",
      items: [
        "Isolant rigide collé au béton plutôt qu'en natte",
        "Bas des murs en gypse résistant à l'humidité",
        "Plancher en vinyle ou en céramique, jamais en stratifié",
        "Clapet et pompe accessibles par une trappe",
        "Électricité du sous-sol sur des circuits qu'on peut couper sans descendre",
      ],
    },
    {
      type: "p",
      text: "Pour un projet complet dans l'arrondissement, voyez notre page [Pierrefonds-Roxboro](/zones/pierrefonds-roxboro) et notre service de [reconstruction après sinistre](/services/renovation/apres-sinistre).",
    },
  ],
  faq: {
    heading: "Questions sur un sous-sol inondé à Pierrefonds",
    items: [
      {
        q: "Ma maison de Roxboro a été inondée en 2017. Dois-je rebâtir autrement ?",
        a: "Oui. La Ville prévient que ces secteurs peuvent être inondés de nouveau. On rebâtit avec des matériaux qui tolèrent l'eau et on garde le clapet et la pompe accessibles.",
      },
      {
        q: "Qui fournit les sacs de sable à Pierrefonds-Roxboro ?",
        a: "Le propriétaire. L'arrondissement livre des palettes seulement si le plan particulier d'intervention est activé pour le secteur, et la Ville demande de ne pas appeler le 311 pour des sacs.",
      },
      {
        q: "Dilamco fait-il le pompage et l'assèchement ?",
        a: "Non. Une firme spécialisée assèche d'abord. Nous reconstruisons ensuite, avec un devis détaillé que l'assureur peut comparer ligne par ligne.",
      },
    ],
  },
  related: {
    heading: "Pour aller plus loin",
    items: [
      {
        title: "Pierrefonds-Roxboro",
        href: "/zones/pierrefonds-roxboro",
        description: "Notre arrondissement, rue Larocque",
      },
      {
        title: "Reconstruction après sinistre",
        href: "/services/renovation/apres-sinistre",
        description: "Ce qu'on rebâtit après l'assèchement",
      },
      {
        title: "Finition de sous-sol",
        href: "/services/renovation/sous-sol",
        description: "Isolation, drainage et permis",
      },
    ],
  },
  sources: [
    {
      title: "Ville de Montréal, « Crue printanière – Pierrefonds-Roxboro »",
      url: "https://montreal.ca/articles/crue-printaniere-pierrefonds-roxboro-4810",
    },
    {
      title: "Ville de Montréal, « Clapet antiretour : la clé pour prévenir refoulement d'égout et inondation »",
      url: "https://montreal.ca/articles/clapet-antiretour-la-cle-pour-prevenir-refoulement-degout-et-inondation-27249",
    },
    {
      title: "Gouvernement du Québec, « Vérifier si une propriété est en zone inondable »",
      url: "https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/eau/zones-inondables-mobilite-rives-littoral/verifier-propriete",
    },
  ],
  cta: {
    heading: "Un sous-sol à rebâtir à Pierrefonds-Roxboro ?",
    intro: "Notre bureau est dans l'arrondissement. On vient constater les dommages une fois les lieux secs.",
  },
};
