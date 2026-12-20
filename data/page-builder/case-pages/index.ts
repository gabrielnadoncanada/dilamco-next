import type { PageTemplateData } from "@/features/page-builder";
import { localizePath } from "@/seo/i18n-path";
import { SITE } from "@/seo/schema/site";
import type { QuickFormService } from "@/lib/quick-form-services";
import slugs from "@/seo/site-slugs.json";

type Copy = [string, string];
type CaseSlug = keyof typeof slugs;
export type CaseZone = "rive-sud" | "vaudreuil-dorion" | "saint-laurent" | "montreal";
type Renovation = "cuisine" | "salle-de-bain" | "plancher";
type Photo = { file: string; alt: Copy; landscape?: boolean };
type Details = {
  /** Titre de la page et des liens (60 caractères au plus). */
  name: Copy;
  /** Une phrase pour les cartes et les liens. */
  summary: Copy;
  /** La première photo sert au hero ; toutes vont dans la galerie s'il y en a plusieurs. */
  photos: Photo[];
  /** Page zone qui liste ce chantier. */
  zone: CaseZone;
  /** Ville affichée quand elle diffère de la page zone (Hudson). */
  place?: Copy;
  service: QuickFormService;
  renovation: Renovation;
  /** Année tirée de la date des photos. */
  year: string;
  /** Ce que montrent les photos, rien de plus (160 caractères au plus). */
  work: Copy;
  intro: Copy;
  check: Copy;
  costs: Copy;
  related: CaseSlug;
};

// Sources : photos réelles du chantier (docs/media). La ville vient du GPS des
// photos, l'année de leur date. Jamais de nom de client ni d'adresse. Les
// travaux décrits se limitent à ce que les photos montrent ; les conseils
// portent sur le prochain projet.
//   douche-vitree-rive-sud          IMG_8393 (juillet 2024)
//   cuisine-ilot-quartz-rive-sud    IMG_7947, 7949, 7950 (février 2024)
//   vanite-quartz-rive-sud          IMG_8093 (avril 2024), IMG_7934 (février 2024)
//   salle-de-bain-vaudreuil-dorion  IMG_7243 (avril 2023)
//   bois-franc-vaudreuil-dorion     IMG_7239, 7244 (avril 2023)
//   salle-de-bain-saint-laurent     IMG_7228, 7232 (mars 2023)
//   cuisine-en-u-montreal           IMG_6518 (février 2022)
//   douche-hudson                   IMG_6490 (février 2022)
// Les photos de la Rive-Sud sont prises à la limite de deux municipalités :
// on écrit seulement « Rive-Sud ». À Montréal, on ne nomme pas le quartier.
const cases: Record<CaseSlug, Details> = {
  "douche-vitree-rive-sud": {
    name: [
      "Salle de bain avec douche vitrée sur la Rive-Sud",
      "South Shore bathroom with a glass shower",
    ],
    summary: [
      "Douche à l’italienne avec paroi de verre fixe et céramique grand format.",
      "Walk-in shower with a fixed glass panel and large-format tile.",
    ],
    photos: [
      {
        file: "salle-de-bain-douche-italienne-verre-01",
        alt: [
          "Douche à l’italienne avec paroi de verre fixe dans une salle de bain de la Rive-Sud",
          "Walk-in shower with a fixed glass panel in a South Shore bathroom",
        ],
      },
    ],
    zone: "rive-sud",
    service: "salle-de-bain",
    renovation: "salle-de-bain",
    year: "2024",
    work: [
      "Douche ouverte avec paroi de verre fixe, céramique grand format, pomme de douche murale et douchette",
      "Open shower with a fixed glass panel, large-format tile, wall-mounted shower head and hand shower",
    ],
    intro: [
      "Dans cette salle de bain de la Rive-Sud, la paroi vitrée laisse voir la céramique de la douche à l’italienne. Vous souhaitez un résultat semblable ? Commencez par situer le drain et la porte sur un croquis.",
      "This South Shore bathroom features a walk-in shower with a glass partition that keeps the tile in view. For a similar layout, mark the door and drain on a sketch first.",
    ],
    check: [
      "Une photo de la douche actuelle et une vue depuis la porte nous aident à voir les dégagements. Ajoutez la largeur de l’ouverture et précisez si vous souhaitez enlever le seuil.",
      "Send a photo of the current shower and a view from the doorway. Include the opening width and whether you want a curbless entry.",
    ],
    costs: [
      "Conserver le drain ou le déplacer change la portée des travaux. Faites détailler la préparation du sol, l’étanchéité, le verre et la pose de la céramique.",
      "Keeping or moving the drain changes the scope. Ask for floor preparation, waterproofing, glass and tile installation as separate items.",
    ],
    related: "vanite-quartz-rive-sud",
  },
  "cuisine-ilot-quartz-rive-sud": {
    name: [
      "Cuisine blanche avec îlot en quartz sur la Rive-Sud",
      "White kitchen with a quartz island on the South Shore",
    ],
    summary: [
      "Grand îlot en quartz avec évier, portes vitrées en haut et plancher de bois franc.",
      "Large quartz island with a sink, glass-front uppers and hardwood floors.",
    ],
    photos: [
      {
        file: "cuisine-blanche-ilot-quartz-01",
        landscape: true,
        alt: [
          "Cuisine blanche rénovée avec îlot en quartz sur la Rive-Sud",
          "Renovated white kitchen with a quartz island on the South Shore",
        ],
      },
      {
        file: "cuisine-aire-ouverte-ilot-colonnes-01",
        landscape: true,
        alt: [
          "Îlot avec évier et colonnes de rangement dans la même cuisine",
          "Island with a sink and tall storage units in the same kitchen",
        ],
      },
      {
        file: "cuisine-armoires-vitrees-dosseret-01",
        landscape: true,
        alt: [
          "Portes vitrées et dosseret de céramique au-dessus du comptoir",
          "Glass-front uppers and a tile backsplash above the counter",
        ],
      },
    ],
    zone: "rive-sud",
    service: "cuisine",
    renovation: "cuisine",
    year: "2024",
    work: [
      "Îlot en quartz avec évier, colonnes de rangement, portes vitrées en haut, dosseret de céramique, plancher de bois franc",
      "Quartz island with a sink, tall storage units, glass-front uppers, tile backsplash, hardwood floor",
    ],
    intro: [
      "Cette cuisine de la Rive-Sud associe des armoires blanches à un îlot en quartz. Pour adapter cet aménagement à votre pièce, commencez par les passages autour de l’îlot.",
      "This South Shore kitchen combines white cabinetry with a quartz island. To adapt the layout to your home, start with how people move around the island.",
    ],
    check: [
      "Sur un croquis, placez les fenêtres, les portes, l’évier et les électroménagers. Ajoutez les dimensions de la pièce et le nombre de places souhaitées à l’îlot.",
      "Mark doors, windows, sink and appliances on a sketch. Add room dimensions and how many seats you would like at the island.",
    ],
    costs: [
      "La surface du quartz, les découpes et le déplacement des raccordements changent le budget. Comparez aussi le plancher prévu sous les armoires et dans les pièces attenantes.",
      "Quartz area, cutouts and moving connections affect cost. Compare how much flooring is included under the cabinets and in adjacent rooms.",
    ],
    related: "douche-vitree-rive-sud",
  },
  "vanite-quartz-rive-sud": {
    name: [
      "Vanité en quartz et miroir DEL sur la Rive-Sud",
      "Quartz vanity and LED mirror on the South Shore",
    ],
    summary: [
      "Vanité blanche à tiroirs, comptoir de quartz et miroir rétroéclairé.",
      "White vanity with drawers, a quartz top and a backlit mirror.",
    ],
    photos: [
      {
        file: "salle-de-bain-vanite-miroir-del-quartz-01",
        alt: [
          "Miroir rétroéclairé au-dessus d’une vanité en quartz sur la Rive-Sud",
          "Backlit mirror above a quartz vanity on the South Shore",
        ],
      },
      {
        file: "salle-de-bain-vanite-blanche-quartz-rive-sud-01",
        alt: [
          "Vanité blanche à tiroirs avec lavabo encastré sous le quartz",
          "White vanity with drawers and an undermount sink in the quartz top",
        ],
      },
    ],
    zone: "rive-sud",
    service: "salle-de-bain",
    renovation: "salle-de-bain",
    year: "2024",
    work: [
      "Vanité blanche à portes et tiroirs, comptoir de quartz avec lavabo encastré, miroir DEL rétroéclairé, céramique grand format au sol",
      "White vanity with doors and drawers, quartz top with an undermount sink, backlit LED mirror, large-format floor tile",
    ],
    intro: [
      "Sur la Rive-Sud, cette salle de bain a reçu une vanité blanche à tiroirs, un comptoir de quartz et un miroir DEL rétroéclairé. Le miroir demande une alimentation électrique prévue avant la pose de la vanité.",
      "This South Shore bathroom got a white vanity with drawers, a quartz top and a backlit LED mirror. The mirror needs a power supply planned before the vanity goes in.",
    ],
    check: [
      "Mesurez la largeur du mur où ira la vanité et la distance jusqu’à la toilette. Une photo des tuyaux sous le lavabo actuel montre s’ils peuvent rester en place.",
      "Measure the wall where the vanity will go and the distance to the toilet. A photo of the pipes under the current sink shows whether they can stay where they are.",
    ],
    costs: [
      "Un miroir rétroéclairé ajoute une boîte électrique derrière le miroir et souvent un interrupteur. Faites aussi chiffrer le comptoir à part de la vanité.",
      "A backlit mirror adds an electrical box behind it and often a switch. Ask for the countertop to be priced separately from the vanity.",
    ],
    related: "douche-vitree-rive-sud",
  },
  "salle-de-bain-vaudreuil-dorion": {
    name: [
      "Salle de bain avec douche vitrée à Vaudreuil-Dorion",
      "Bathroom with a glass shower in Vaudreuil-Dorion",
    ],
    summary: [
      "Douche à portes coulissantes vitrées, vanité blanche et céramique au sol.",
      "Shower with sliding glass doors, a white vanity and a tile floor.",
    ],
    photos: [
      {
        file: "salle-de-bain-douche-coulissante-vaudreuil-dorion-01",
        alt: [
          "Salle de bain avec douche à portes coulissantes vitrées à Vaudreuil-Dorion",
          "Bathroom with a sliding glass shower door in Vaudreuil-Dorion",
        ],
      },
    ],
    zone: "vaudreuil-dorion",
    service: "salle-de-bain",
    renovation: "salle-de-bain",
    year: "2023",
    work: [
      "Douche fermée par des portes coulissantes vitrées, vanité blanche avec lavabo intégré, céramique au sol, applique murale",
      "Shower closed by sliding glass doors, white vanity with an integrated sink, tile floor, wall light",
    ],
    intro: [
      "Dans cette salle de bain étroite de Vaudreuil-Dorion, les portes coulissantes de la douche évitent qu’une porte battante bloque le passage devant la vanité.",
      "In this narrow Vaudreuil-Dorion bathroom, sliding shower doors keep a swinging door from blocking the path in front of the vanity.",
    ],
    check: [
      "Mesurez la largeur de la pièce et l’espace libre entre la douche et la vanité. Une photo prise depuis la porte montre comment on circule dans la pièce.",
      "Measure the width of the room and the clear space between the shower and the vanity. A photo taken from the doorway shows how people move through the room.",
    ],
    costs: [
      "Garder la douche au même endroit limite la plomberie à refaire. Les portes vitrées, la base de douche et la céramique se chiffrent séparément.",
      "Keeping the shower where it is limits the plumbing work. The glass doors, the shower base and the tile are priced as separate items.",
    ],
    related: "bois-franc-vaudreuil-dorion",
  },
  "bois-franc-vaudreuil-dorion": {
    name: ["Plancher de bois franc à Vaudreuil-Dorion", "Hardwood flooring in Vaudreuil-Dorion"],
    summary: [
      "Bois franc posé dans deux pièces de la même maison, avec plinthes blanches.",
      "Hardwood installed in two rooms of the same house, with white baseboards.",
    ],
    photos: [
      {
        file: "plancher-bois-franc-neuf-01",
        alt: [
          "Plancher de bois franc posé dans une maison de Vaudreuil-Dorion",
          "Hardwood floor installed in a Vaudreuil-Dorion home",
        ],
      },
      {
        file: "plancher-bois-franc-chambre-vaudreuil-dorion-01",
        alt: [
          "Deuxième pièce avec le même bois franc et des plinthes blanches",
          "A second room with the same hardwood and white baseboards",
        ],
      },
    ],
    zone: "vaudreuil-dorion",
    service: "plancher",
    renovation: "plancher",
    year: "2023",
    work: [
      "Bois franc posé dans deux pièces, plinthes blanches",
      "Hardwood installed in two rooms, white baseboards",
    ],
    intro: [
      "Ce plancher de bois franc a été posé à Vaudreuil-Dorion. Pour comparer les options chez vous, identifiez les pièces à couvrir et les endroits où le nouveau bois rejoint un autre revêtement.",
      "Dilamco installed this hardwood floor in Vaudreuil-Dorion. To compare options, list the rooms you want to cover and where the wood meets another flooring material.",
    ],
    check: [
      "Notez la longueur et la largeur de chaque pièce. Une photo des seuils montre les raccords à prévoir avec les pièces voisines.",
      "Note each room’s length and width. Photos of thresholds help identify transitions to adjacent rooms.",
    ],
    costs: [
      "Une soumission au pied carré peut laisser de côté le retrait du plancher actuel, le nivellement, les plinthes et les transitions. Faites préciser ces postes.",
      "A price per square foot can leave out removal, levelling, baseboards and transitions. Ask for these items separately.",
    ],
    related: "salle-de-bain-vaudreuil-dorion",
  },
  "salle-de-bain-saint-laurent": {
    name: [
      "Salle de bain avec bain autoportant à Saint-Laurent",
      "Bathroom with a freestanding tub in Saint-Laurent",
    ],
    summary: [
      "Double vanité, bain autoportant et douche vitrée en coin, carreaux effet marbre.",
      "Double vanity, freestanding tub and a glass corner shower with marble-look tile.",
    ],
    photos: [
      {
        file: "salle-de-bain-marbre-meuble-lavabo-flottant-01",
        alt: [
          "Double vanité grise et bain autoportant dans une salle de bain de Saint-Laurent",
          "Grey double vanity and freestanding tub in a Saint-Laurent bathroom",
        ],
      },
      {
        file: "salle-de-bain-douche-coin-vitree-saint-laurent-01",
        alt: [
          "Douche vitrée en coin avec carreaux effet marbre, même salle de bain",
          "Glass corner shower with marble-look tile in the same bathroom",
        ],
      },
    ],
    zone: "saint-laurent",
    service: "salle-de-bain",
    renovation: "salle-de-bain",
    year: "2023",
    work: [
      "Double vanité grise à deux lavabos, bain autoportant, douche vitrée en coin, carreaux effet marbre au sol et aux murs",
      "Grey double vanity with two sinks, freestanding tub, glass corner shower, marble-look tile on floor and walls",
    ],
    intro: [
      "À Saint-Laurent, cette salle de bain réunit un bain autoportant et une douche vitrée en coin. Avec les deux dans la même pièce, on prévoit l’espace autour du bain avant de choisir la douche.",
      "This Saint-Laurent bathroom fits both a freestanding tub and a glass corner shower. With both in one room, plan the space around the tub before choosing the shower.",
    ],
    check: [
      "Notez les dimensions de la pièce et la position du drain du bain actuel. Indiquez si vous voulez garder un bain, une douche ou les deux.",
      "Note the room dimensions and where the current tub drain sits. Tell us whether you want to keep a tub, a shower or both.",
    ],
    costs: [
      "Un bain autoportant demande souvent de déplacer le drain et d’ajouter une robinetterie au sol ou au mur. Une double vanité ajoute un deuxième raccordement d’eau.",
      "A freestanding tub often means moving the drain and adding a floor or wall faucet. A double vanity adds a second set of water connections.",
    ],
    related: "cuisine-en-u-montreal",
  },
  "cuisine-en-u-montreal": {
    name: [
      "Cuisine en U avec dosseret métro à Montréal",
      "U-shaped kitchen with a subway backsplash in Montreal",
    ],
    summary: [
      "Cuisine blanche style shaker sur trois murs, dosseret métro et éclairage sous les armoires.",
      "White shaker kitchen on three walls, subway tile backsplash and under-cabinet lighting.",
    ],
    photos: [
      {
        file: "cuisine-shaker-en-u-dosseret-metro-01",
        landscape: true,
        alt: [
          "Cuisine en U blanche avec dosseret de céramique métro à Montréal",
          "White U-shaped kitchen with a subway tile backsplash in Montreal",
        ],
      },
    ],
    zone: "montreal",
    service: "cuisine",
    renovation: "cuisine",
    year: "2022",
    work: [
      "Cuisine blanche style shaker sur trois murs, dosseret de céramique métro, éclairage sous les armoires, céramique grise au sol",
      "White shaker kitchen on three walls, subway tile backsplash, under-cabinet lighting, grey tile floor",
    ],
    intro: [
      "Cette cuisine montréalaise occupe trois murs en U. Ce plan garde le comptoir continu et laisse le centre de la pièce libre, ce qui convient aux cuisines fermées des plex.",
      "This Montreal kitchen runs along three walls in a U. The layout keeps the counter continuous and leaves the middle of the room open, which suits the closed kitchens found in plexes.",
    ],
    check: [
      "Mesurez chaque mur et notez où se trouvent les fenêtres, les portes et les prises. Dans un plex, dites-nous à quel étage se trouve la cuisine.",
      "Measure each wall and note where the windows, doors and outlets are. In a plex, tell us which floor the kitchen is on.",
    ],
    costs: [
      "Dans un U, les coins demandent des modules d’angle et des découpes de comptoir. L’éclairage sous les armoires ajoute du filage à prévoir avant le dosseret.",
      "In a U layout, the corners need corner units and countertop cutouts. Under-cabinet lighting adds wiring that has to be planned before the backsplash.",
    ],
    related: "salle-de-bain-saint-laurent",
  },
  "douche-hudson": {
    name: ["Douche en céramique effet pierre à Hudson", "Stone-look tile shower in Hudson"],
    summary: [
      "Douche en carreaux effet pierre claire, robinetterie champagne et pomme de pluie.",
      "Light stone-look tile shower, champagne fixtures and a rain head.",
    ],
    photos: [
      {
        file: "salle-de-bain-douche-pierre-claire-01",
        alt: [
          "Douche en céramique effet pierre claire avec robinetterie champagne à Hudson",
          "Light stone-look tile shower with champagne fixtures in Hudson",
        ],
      },
    ],
    zone: "vaudreuil-dorion",
    place: ["Hudson", "Hudson"],
    service: "salle-de-bain",
    renovation: "salle-de-bain",
    year: "2022",
    work: [
      "Murs de douche en carreaux effet pierre claire, pomme de pluie, douchette sur barre, robinetterie couleur champagne",
      "Shower walls in light stone-look tile, rain shower head, hand shower on a slide bar, champagne-finish fixtures",
    ],
    intro: [
      "À Hudson, cette douche est habillée de carreaux effet pierre claire. La robinetterie champagne réunit une pomme de pluie et une douchette sur barre.",
      "In Hudson, this shower is lined with light stone-look tile. The champagne fixtures pair a rain head with a hand shower on a slide bar.",
    ],
    check: [
      "Indiquez les dimensions de la douche actuelle et sa hauteur jusqu’au plafond. Une photo de la robinetterie montre si les valves peuvent rester.",
      "Give the size of the current shower and its height to the ceiling. A photo of the fixtures shows whether the valves can stay.",
    ],
    costs: [
      "La surface de céramique à poser pèse sur le prix. Une pomme de pluie avec une douchette demande souvent une valve à deux sorties.",
      "The tile area to install weighs on the price. A rain head plus a hand shower often needs a two-outlet valve.",
    ],
    related: "salle-de-bain-vaudreuil-dorion",
  },
};

const ZONE_LABEL: Record<CaseZone, Copy> = {
  "rive-sud": ["Rive-Sud", "South Shore"],
  "vaudreuil-dorion": ["Vaudreuil-Dorion", "Vaudreuil-Dorion"],
  "saint-laurent": ["Saint-Laurent", "Saint-Laurent"],
  montreal: ["Montréal", "Montreal"],
};

const RENOVATION_LABEL: Record<Renovation, Copy> = {
  cuisine: ["Rénovation de cuisine", "Kitchen renovation"],
  "salle-de-bain": ["Rénovation de salle de bain", "Bathroom renovation"],
  plancher: ["Pose de plancher", "Flooring installation"],
};

const entries = Object.entries(cases) as [CaseSlug, Details][];
const lang = (locale: "fr" | "en") => (locale === "en" ? 1 : 0);
const src = (file: string) => "/images/realisations/" + file + ".webp";
const placeOf = (item: Details, i: number) => (item.place ?? ZONE_LABEL[item.zone])[i];

export const publicCases = Object.keys(cases);

/** Cartes de /projets : un chantier par carte, les plus récents d’abord. */
export function caseCards(locale: "fr" | "en" = "fr") {
  const i = lang(locale);
  return [...entries]
    .sort(([, a], [, b]) => b.year.localeCompare(a.year))
    .map(([slug, item]) => ({
      title: item.name[i],
      description: item.summary[i],
      href: "/chantiers/" + slug,
      image: { src: src(item.photos[0].file), alt: item.photos[0].alt[i] },
      meta: [placeOf(item, i), item.year],
    }));
}

/** Liens vers les chantiers d’une page zone. */
export function caseLinks(zone: CaseZone, locale: "fr" | "en" = "fr") {
  const i = lang(locale);
  return entries
    .filter(([, item]) => item.zone === zone)
    .map(([slug, item]) => ({
      title: item.name[i],
      description: item.summary[i],
      href: "/chantiers/" + slug,
    }));
}

export function getCase(slug: string, locale: "fr" | "en" = "fr"): PageTemplateData | null {
  if (!Object.hasOwn(cases, slug)) return null;
  const item = cases[slug as CaseSlug];
  const i = lang(locale);
  const t = (fr: string, en: string) => (i ? en : fr);
  const name = item.name[i];
  const path = "/chantiers/" + slug;
  const city = placeOf(item, i);
  const service = "/services/renovation/" + item.renovation;
  const main = item.photos[0];
  const related = cases[item.related];
  const gallery = item.photos.length > 1
    ? [
        {
          id: "photos",
          content: {
            type: "grid",
            variant: "image-cards-slider-lightbox",
            props: {
              heading: t("Photos du chantier", "Project photos"),
              items: item.photos.map((p) => ({ image: { src: src(p.file), alt: p.alt[i] } })),
            },
          },
        },
      ]
    : [];
  return {
    template: "default",
    metadata: {
      title: name,
      description: t(
        name + ", " + item.year + ". Photos du chantier, travaux réalisés et quoi préparer pour un projet semblable.",
        name + ", " + item.year + ". Project photos, the work done and what to prepare for a similar renovation.",
      ),
      path,
      ogImage: {
        url: src(main.file),
        alt: main.alt[i],
        width: main.landscape ? 1800 : 1350,
        height: main.landscape ? 1350 : 1800,
      },
    },
    breadcrumbs: [
      ["/", t("Accueil", "Home")],
      ["/projets", t("Projets", "Projects")],
      [path, name],
    ].map(([url, label]) => ({ name: label, url: SITE.url + localizePath(url, locale) })),
    blocks: [
      {
        id: "hero",
        content: {
          type: "hero",
          variant: "centered",
          props: {
            heading: name,
            description: item.intro[i],
            image: { src: src(main.file), alt: main.alt[i] },
            caption: city + " · " + item.year,
            actions: [
              {
                label: t("J’ai un projet semblable", "Plan a similar project"),
                href: "#demande",
                variant: "primary",
              },
              {
                label: t("Voir le service", "Explore the service"),
                href: service,
                variant: "ghost",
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
            heading: t("Le chantier en bref", "Project at a glance"),
            rows: [
              { label: t("Ville", "City"), value: city },
              { label: t("Travaux", "Work"), value: RENOVATION_LABEL[item.renovation][i] },
              { label: t("Sur les photos", "In the photos"), value: item.work[i] },
              { label: t("Année", "Year"), value: item.year },
            ],
            note: t(
              "Le nom du client et l’adresse restent confidentiels.",
              "The client’s name and address stay confidential.",
            ),
          },
        },
      },
      ...gallery,
      {
        id: "preparer",
        content: {
          type: "faq",
          variant: "accordion",
          props: {
            heading: t("Pour un projet semblable chez vous", "Planning a similar project"),
            items: [
              {
                q: t(
                  "Que faut-il préparer pour la visite ?",
                  "What should I prepare for the visit?",
                ),
                a: item.check[i],
              },
              {
                q: t("Qu’est-ce qui influence le prix ?", "What affects the price?"),
                a: item.costs[i],
              },
            ],
          },
        },
      },
      {
        id: "liens",
        content: {
          type: "grid",
          variant: "link-cards-compact",
          props: {
            heading: t("À voir aussi", "See also"),
            columns: "3",
            items: [
              { title: related.name[i], href: "/chantiers/" + item.related },
              {
                title: t("Rénovation · ", "Renovation · ") + ZONE_LABEL[item.zone][i],
                href: "/zones/" + item.zone,
              },
              { title: RENOVATION_LABEL[item.renovation][i], href: service },
            ],
          },
        },
      },
      {
        id: "demande",
        content: {
          type: "cta",
          variant: "band-quick-form",
          props: {
            heading: t("Décrivez votre projet", "Tell us about your project"),
            intro: t(
              "La référence à cette réalisation accompagnera votre demande.",
              "Your request will include a reference to this project.",
            ),
            service: item.service,
            reference: name,
            submitLabel: t("Demander une visite", "Request a visit"),
          },
        },
      },
    ],
  };
}
