// Pages rendues à la demande selon un paramètre d'URL (searchParams). harvest.mjs
// en garde une version par valeur ; toute autre valeur donne la page de base.
export const dynamicPages = [
  {
    path: "/landing/construction",
    param: "travaux",
    // Mêmes valeurs que QUICK_FORM_SERVICES (lib/quick-form-services.ts).
    values: [
      "cuisine",
      "salle-de-bain",
      "sous-sol",
      "agrandissement",
      "plancher",
      "portes-et-fenetres",
      "toiture",
      "apres-sinistre",
      "drain-fondation",
      "renovation-complete",
      "commercial",
      "autre",
    ],
  },
];
