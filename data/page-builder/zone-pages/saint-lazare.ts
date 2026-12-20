// Page zone : Saint-Lazare (Vaudreuil-Soulanges). Saint-Lazare figurait déjà dans
// la zone desservie de la page Vaudreuil-Dorion (areaServed) avant cette page.
// Sources consultées le 2026-12-20 :
// - Ville de Saint-Lazare, bulletin municipal « Le Saint-Laz' », hiver 2025 : Service de
//   l'urbanisme, 450 424-8000, poste 242, urbanisme@ville.saint-lazare.qc.ca ; « Avant
//   d'entamer tout projet, vérifiez auprès du Service de l'urbanisme si une réglementation
//   est applicable » ; certaines demandes de permis se font en ligne (ville.saint-lazare.qc.ca/permis) :
//   https://contenu.maruche.ca/Fichiers/228290ed-49b5-4dff-af87-e59de42eefd0/Sites/22bca542-ef7d-ec11-81d5-00155d000708/Documents/Bulletin%20municipal_Hiver%202025_Web.pdf
// - Ville de Saint-Lazare, Service de l'urbanisme, fiche « Clôtures » (2018) : un certificat
//   d'abattage d'arbres est requis si le projet implique la coupe d'arbres :
//   https://contenu.maruche.ca/Fichiers/228290ed-49b5-4dff-af87-e59de42eefd0/Sites/22bca542-ef7d-ec11-81d5-00155d000708/Documents/Permis/Clotures2018FR.pdf
// - Wikipédia, « Saint-Lazare, Quebec » (22 354 hab. en 2021, MRC de Vaudreuil-Soulanges,
//   environ 3 500 chevaux, croissance rapide dans les années 1990 avec l'arrivée de jeunes
//   familles, sol de sable épais, A-40, routes 340 et 342) :
//   https://en.wikipedia.org/wiki/Saint-Lazare,_Quebec
// - Prix du marché 2026 : mêmes fourchettes et mêmes sources que la page
//   renovation-pages/agrandissement-de-maison.ts.
// - Licence RBQ 8306-0806-27 (registre RBQ, consulté 2026-09-18).
// Aucun tarif de permis d'agrandissement n'a pu être lu sur le site de la Ville : on n'en
// affiche pas.

import type { PageTemplateData } from "@/features/page-builder";
import { SITE } from "@/seo/schema/site";

export const zoneSaintLazarePage: PageTemplateData = {
  template: "services",
  metadata: {
    title: "Agrandissement de maison à Saint-Lazare",
    description:
      "Agrandissement de maison à Saint-Lazare : rallonge, garage ou étage, permis et certificat d'abattage déposés pour vous. Sous-sol et cuisine aussi.",
    path: "/zones/saint-lazare",
    ogAlt: "Agrandissement de maison à Saint-Lazare par Dilamco",
  },
  breadcrumbs: [
    { name: "Accueil", url: SITE.url + "/" },
    { name: "Zones desservies", url: SITE.url + "/zones" },
    { name: "Saint-Lazare", url: SITE.url + "/zones/saint-lazare" },
  ],
  service: {
    name: "Entrepreneur général à Saint-Lazare",
    description:
      "Agrandissement de maison et rénovation résidentielle à Saint-Lazare, dans Vaudreuil-Soulanges, par un entrepreneur général licencié RBQ établi à Pierrefonds-Roxboro.",
    url: SITE.url + "/zones/saint-lazare",
    serviceType: "Agrandissement de maison",
    areaServed: [
      "Saint-Lazare",
      "Chemin Sainte-Angélique",
      "Vaudreuil-Soulanges",
      "Vaudreuil-Dorion",
      "Hudson",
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
          heading: "Saint-Lazare",
          description:
            "Rallonge, garage ou étage ajouté à Saint-Lazare, par un entrepreneur général licencié qui travaille déjà dans Vaudreuil-Soulanges.",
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
            alt: "Agrandissement d'une maison unifamiliale à Saint-Lazare",
          },
          facts: [
            {
              label: "Notre base",
              value: "Pierrefonds-Roxboro, à une trentaine de minutes par l'A-40",
            },
            {
              label: "Où demander le permis",
              value: "Service de l'urbanisme, 450 424-8000, poste 242",
            },
            {
              label: "Type de maisons",
              value: "Surtout des unifamiliales bâties depuis les années 1990",
            },
            {
              label: "Premier retour",
              value: "On vous répond en 24 à 48 heures ouvrables",
            },
          ],
        },
      },
    },
    {
      id: "fiche",
      content: {
        type: "split",
        variant: "fact-sheet",
        props: {
          heading: "Ce qu'il faut savoir avant d'agrandir à Saint-Lazare",
          rows: [
            {
              label: "Caractère de la ville",
              value:
                "Saint-Lazare garde un caractère champêtre : on y compte environ 3 500 chevaux.",
            },
            {
              label: "Arbres sur le terrain",
              value:
                "Couper un arbre pour faire place à la rallonge demande un certificat d'abattage.",
            },
            {
              label: "Avant de dessiner",
              value:
                "La Ville demande de vérifier les règles qui s'appliquent avec son Service de l'urbanisme.",
            },
            {
              label: "Projets courants",
              value:
                "Ajouter une rallonge ou un garage, finir un sous-sol, refaire une cuisine.",
            },
          ],
          image: {
            src: "/images/generated/renovation/renovation-extension-approach-01.webp",
            alt: "Planification d'un agrandissement sur un terrain de Saint-Lazare",
          },
        },
      },
    },
    {
      id: "agrandissement",
      content: {
        type: "split",
        variant: "list-actions-image-card",
        props: {
          heading: "Combien coûte agrandir à Saint-Lazare",
          intro:
            "Prix du marché du grand Montréal en 2026, puis les démarches à prévoir avec la Ville.",
          items: [
            {
              title: "Rallonge d'un étage",
              description: "de 125 000 $ à 200 000 $, de 12 x 12 à 12 x 25 pi",
            },
            {
              title: "Rallonge de deux étages",
              description: "de 150 000 $ à 260 000 $, même surface au sol sur deux niveaux",
            },
            {
              title: "Ajout d'un étage",
              description: "de 175 $ à 400 $ le pi², si la fondation le porte",
            },
            {
              title: "Permis",
              description: "demandé au Service de l'urbanisme, souvent en ligne",
            },
            {
              title: "Arbres à couper",
              description: "un certificat d'abattage s'ajoute au permis",
            },
          ],
          actions: [
            {
              label: "Voir l'agrandissement",
              href: "/services/renovation/agrandissement-de-maison",
              variant: "primary",
            },
            {
              label: "Permis par ville",
              href: "/blogue/permis-agrandissement-maison",
              variant: "ghost",
            },
          ],
          image: {
            src: "/images/generated/services/service-renovation-project-02.webp",
            alt: "Rallonge en construction derrière une maison de Saint-Lazare",
          },
        },
      },
    },
    {
      id: "services",
      content: {
        type: "grid",
        variant: "image-cards-slider",
        props: {
          heading: "Nos services à Saint-Lazare",
          items: [
            {
              title: "Agrandissement de maison",
              href: "/services/renovation/agrandissement-de-maison",
              description:
                "On ajoute une pièce ou un garage en tenant compte des arbres du terrain",
              image: {
                src: "/images/generated/services/service-renovation-project-03.webp",
                alt: "Agrandissement intégré à une maison de Saint-Lazare",
              },
              footerCtaLabel: "Voir l'agrandissement",
            },
            {
              title: "Finition de sous-sol",
              href: "/services/renovation/sous-sol",
              description:
                "On transforme le sous-sol d'une maison des années 1990 en pièces habitables",
              image: {
                src: "/images/generated/spaces/space-sous-sol-rangement-01.webp",
                alt: "Sous-sol fini dans une maison de Saint-Lazare",
              },
              footerCtaLabel: "Voir le service",
            },
            {
              title: "Rénovation de cuisine",
              href: "/services/renovation/cuisine",
              description:
                "On ouvre la cuisine d'origine sur la salle à manger et on refait les finis",
              image: {
                src: "/images/generated/home/home-featured-cuisine-project-01.webp",
                alt: "Cuisine refaite dans une maison de Saint-Lazare",
              },
              footerCtaLabel: "Voir la cuisine",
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
          heading: "Aussi desservies près de Saint-Lazare",
          columns: "3",
          items: [
            {
              title: "Vaudreuil-Dorion",
              href: "/zones/vaudreuil-dorion",
            },
            {
              title: "Pierrefonds-Roxboro",
              href: "/zones/pierrefonds-roxboro",
            },
            {
              title: "Beaconsfield",
              href: "/zones/beaconsfield",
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
          heading: "Questions fréquentes à Saint-Lazare",
          items: [
            {
              q: "Où demande-t-on un permis d'agrandissement à Saint-Lazare ?",
              a: "Au Service de l'urbanisme de la Ville, au 450 424-8000, poste 242. Certaines demandes se font en ligne. Nous préparons le dossier, le déposons et répondons aux questions de la Ville jusqu'au permis.",
            },
            {
              q: "Faut-il un certificat pour couper des arbres à Saint-Lazare ?",
              a: "Oui, si l'agrandissement oblige à abattre des arbres. Nous repérons les arbres touchés quand on place la rallonge sur le terrain, pour que la demande de certificat parte avec celle du permis.",
            },
            {
              q: "Combien coûte un agrandissement de maison à Saint-Lazare ?",
              a: "Dans le grand Montréal en 2026, une rallonge d'un étage coûte de 125 000 $ à 200 000 $ et un étage ajouté de 175 $ à 400 $ le pi². Les frais de permis de la Ville s'ajoutent et entrent dans notre soumission.",
            },
            {
              q: "Vous déplacez-vous jusqu'à Saint-Lazare ?",
              a: "Oui. Notre bureau est à Pierrefonds-Roxboro, à une trentaine de minutes par l'autoroute 40, et nous avons déjà livré des chantiers à Vaudreuil-Dorion et à Hudson.",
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
          heading: "Un agrandissement à Saint-Lazare ?",
          intro:
            "Dites-nous ce que vous voulez ajouter et la taille du terrain. On fixe la visite.",
          city: "Saint-Lazare",
          submitLabel: "Demander ma soumission",
        },
      },
    },
  ],
};
