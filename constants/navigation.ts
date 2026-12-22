import {
  Hammer,
  Layers,
  Building2,
  Bath,
  ChefHat,
  Sofa,
  Briefcase,
  HardHat,
  Info,
  MapPin,
  Droplets,
  Grid2x2,
  Home,
  Newspaper,
  Shovel,
} from "lucide-react";
import type { MenuItem } from "@/components/navbar/navbar.types";
import type { Brand, FooterNavSection, LegalLink } from "@/types/navigation";

export const BRAND: Brand = {
  url: "/",
  src: "/images/logo.svg",
  alt: "Dilamco",
  title: "Dilamco",
  tagline:
    "Entrepreneur général en rénovation résidentielle. Ouest-de-l'Île, Montréal, Laval et Rive-Sud.",
};

export const MAIN_NAV: MenuItem[] = [
  {
    title: "Services",
    groups: [
      {
        title: "Rénovation et construction",
        links: [
          {
            label: "Rénovation clé en main",
            url: "/services/renovation/",
            icon: HardHat,
            description: "Un seul entrepreneur du permis à la livraison.",
          },
          {
            label: "Rénovation de cuisine",
            url: "/services/renovation/cuisine/",
            icon: ChefHat,
            description: "Plomberie, électricité, armoires et finition coordonnées.",
          },
          {
            label: "Rénovation de salle de bain",
            url: "/services/renovation/salle-de-bain/",
            icon: Bath,
            description: "Étanchéité, ventilation, plomberie et céramique.",
          },
          {
            label: "Finition de sous-sol",
            url: "/services/renovation/sous-sol/",
            icon: Sofa,
            description: "Isolation, drainage, permis et aménagement complet.",
          },
          {
            label: "Agrandissement de maison",
            url: "/services/renovation/agrandissement-de-maison/",
            icon: Building2,
            description: "Permis, fondation, structure, murs et toit.",
          },
          {
            label: "Rénovation de plancher",
            url: "/services/renovation/plancher/",
            icon: Layers,
            description: "Bois franc, vinyle ou céramique, support mis à niveau.",
          },
          {
            label: "Après sinistre",
            url: "/services/renovation/apres-sinistre/",
            icon: Droplets,
            description: "Dégât d'eau ou feu : reconstruction et assurances.",
          },
          {
            label: "Portes et fenêtres",
            url: "/services/renovation/portes-et-fenetres/",
            icon: Grid2x2,
            description: "Fenêtres, porte patio, porte d'entrée, sous-sol.",
          },
          {
            label: "Toiture",
            url: "/services/renovation/toiture/",
            icon: Home,
            description: "Bardeaux, toit plat, entretoit et gouttières.",
          },
          {
            label: "Drain français et fondation",
            url: "/services/renovation/drain-francais-fondation/",
            icon: Shovel,
            description: "Drain, membrane, fissures et clapet antiretour.",
          },
          {
            label: "Commercial",
            url: "/services/renovation/commercial/",
            icon: Briefcase,
            description: "Bureaux, commerces et améliorations locatives.",
          },
        ],
      },
    ],
  },
  {
    title: "Zones",
    groups: [
      {
        title: "Villes desservies",
        links: [
          {
            label: "Pierrefonds-Roxboro",
            url: "/zones/pierrefonds-roxboro/",
            icon: MapPin,
            description: "Notre base : entrepreneur général sur place.",
          },
          {
            label: "Dollard-des-Ormeaux",
            url: "/zones/dollard-des-ormeaux/",
            icon: MapPin,
          },
          {
            label: "Kirkland",
            url: "/zones/kirkland/",
            icon: MapPin,
          },
          {
            label: "Pointe-Claire",
            url: "/zones/pointe-claire/",
            icon: MapPin,
          },
          {
            label: "Beaconsfield",
            url: "/zones/beaconsfield/",
            icon: MapPin,
          },
          {
            label: "Dorval",
            url: "/zones/dorval/",
            icon: MapPin,
          },
          {
            label: "L'Île-Bizard–Sainte-Geneviève",
            url: "/zones/ile-bizard-sainte-genevieve/",
            icon: MapPin,
          },
          {
            label: "Montréal",
            url: "/zones/montreal/",
            icon: MapPin,
          },
          {
            label: "Ahuntsic-Cartierville",
            url: "/zones/ahuntsic-cartierville/",
            icon: MapPin,
          },
          {
            label: "Saint-Laurent",
            url: "/zones/saint-laurent/",
            icon: MapPin,
          },
          {
            label: "Laval",
            url: "/zones/laval/",
            icon: MapPin,
          },
          {
            label: "Vaudreuil-Dorion",
            url: "/zones/vaudreuil-dorion/",
            icon: MapPin,
          },
          {
            label: "Saint-Lazare",
            url: "/zones/saint-lazare/",
            icon: MapPin,
          },
          {
            label: "Rive-Sud",
            url: "/zones/rive-sud/",
            icon: MapPin,
            description: "Longueuil, Brossard, Saint-Lambert et environs.",
          },
          {
            label: "Toutes les zones",
            url: "/zones/",
            icon: Home,
            description: "Grand Montréal, Laval, Rive-Sud et Vaudreuil.",
          },
        ],
      },
    ],
  },
  {
    title: "Projets",
    url: "/projets/",
  },
  {
    title: "À propos",
    groups: [
      {
        title: "À propos",
        links: [
          {
            label: "Notre approche",
            url: "/a-propos/",
            icon: Info,
            description: "Entrepreneur général licencié depuis 2004.",
          },
          {
            label: "Processus",
            url: "/processus/",
            icon: Hammer,
            description: "De l'estimation au chantier livré.",
          },
          {
            label: "Blogue",
            url: "/blogue/",
            icon: Newspaper,
            description: "Prix, permis et licence expliqués avant de signer.",
          },
        ],
      },
    ],
  },
];

export const FOOTER_NAV: FooterNavSection[] = [
  {
    title: "Services",
    links: [
      { text: "Clé en main", url: "/services/renovation/" },
      { text: "Cuisine", url: "/services/renovation/cuisine/" },
      {
        text: "Salle de bain",
        url: "/services/renovation/salle-de-bain/",
      },
      { text: "Sous-sol", url: "/services/renovation/sous-sol/" },
      {
        text: "Agrandissement",
        url: "/services/renovation/agrandissement-de-maison/",
      },
      { text: "Après sinistre", url: "/services/renovation/apres-sinistre/" },
      {
        text: "Portes et fenêtres",
        url: "/services/renovation/portes-et-fenetres/",
      },
      { text: "Toiture", url: "/services/renovation/toiture/" },
      {
        text: "Drain français et fondation",
        url: "/services/renovation/drain-francais-fondation/",
      },
      { text: "Commercial", url: "/services/renovation/commercial/" },
    ],
  },
  {
    title: "Zones",
    links: [
      { text: "Pierrefonds-Roxboro", url: "/zones/pierrefonds-roxboro/" },
      { text: "Dollard-des-Ormeaux", url: "/zones/dollard-des-ormeaux/" },
      { text: "Kirkland", url: "/zones/kirkland/" },
      { text: "Pointe-Claire", url: "/zones/pointe-claire/" },
      { text: "Laval", url: "/zones/laval/" },
      { text: "Rive-Sud", url: "/zones/rive-sud/" },
      { text: "Toutes les zones", url: "/zones/" },
    ],
  },
  {
    title: "À propos",
    links: [
      { text: "Projets", url: "/projets/" },
      { text: "Notre approche", url: "/a-propos/" },
      { text: "Processus", url: "/processus/" },
      { text: "Blogue", url: "/blogue/" },
      { text: "Contact", url: "/contact/" },
    ],
  },
];

// Pages légales pas encore créées -> aucun lien (évite les 404).
// Réajouter ici quand /politique-de-confidentialite et /conditions-dutilisation existeront.
export const LEGAL_LINKS: LegalLink[] = [];

export const COPYRIGHT_TEXT = `© ${new Date().getFullYear()} Dilamco (9139-1250 Québec inc.). Licence RBQ 8306-0806-27. Tous droits réservés.`;
