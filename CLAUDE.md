# Dilamco

Site vitrine de Dilamco, **entrepreneur général en rénovation résidentielle** (licence RBQ 8306-0806-27, depuis 2004, base à Pierrefonds-Roxboro / Ouest-de-l'Île) ; les armoires et comptoirs sont fournis dans le contrat de rénovation, sans section dédiée sur le site (retirée le 2026-12-13, voir `AGENTS.md`). Next.js bilingue FR/EN. FR est la langue source, EN vit sous `/en` avec des segments d'URL traduits.

**Positionnement (pivot 2026-09-18, demandé par le propriétaire Sean Diffley)** : le site vend un entrepreneur général — permis, coordination des corps de métier, contrat écrit, échéancier — pas un cuisiniste. Jamais « cuisiniste », « ébéniste », « atelier », « fabricant », « artisan » (pas d'atelier : armoires fournies par une usine partenaire). Jamais de promesse de maison neuve ni de garantie GCR (licence sans catégorie 1.1). La boutique de caissons en stock a été **retirée** (branche `backup/boutique`, tag `boutique-backup-2026-09-18`, snapshot `D:/laragon/www/d-co/_boutique-backup/`) ; `/boutique/*` redirige en 301.

**`AGENTS.md` contient les pièges i18n/SEO critiques — le lire avant toute tâche touchant les URL, les slugs, les métadonnées ou les sitemaps.** Ils ne sont pas répétés ici.

## Commandes

```bash
pnpm dev               # développement
pnpm build             # build-content-dates + next build
pnpm test              # vitest
pnpm lint              # eslint
pnpm run images:generate / images:apply / images:webp
```

`postbuild` enchaîne `next-sitemap`, la sitemap d'images et le stylage des sitemaps — un changement de routing casse silencieusement les sitemaps si `next-sitemap.config.js` et `scripts/generate-image-sitemap.mjs` ne sont pas mis à jour en parallèle (voir `AGENTS.md`).

## Stack

Next.js 16 App Router · React 19 · TypeScript · next-intl v4 (routing localisé) · Tailwind v4 · Radix + Base UI + shadcn · GSAP + split-type (animations) · react-hook-form + Zod v4 · Resend (courriels) · recharts · sharp (scripts) · Vitest · pnpm.

## Structure

```text
app/[locale]/            routes localisées (services, services/renovation, zones, projets, blogue, ...)
features/page-builder/   système de blocs piloté par registre — la cible de toute migration
data/page-builder/**     contenu ET métadonnées des pages (renovation-, service-, zone-, blog-posts, landing-, static-pages)
components/              ui, elements, navbar, footer, animations
lib/seo                  helpers SEO
seo/i18n-path.ts         maps de traduction des segments d'URL (source des canonical/hreflang) + ZONE_EN
seo/schema/site.ts       identité (RBQ, adresse, avis) + builders.ts (GeneralContractor, Service, FAQ)
i18n/routing.ts          pathnames next-intl
messages/                traductions FR/EN
docs/media/              photos réelles de Sean (JPG bruts) → public/images/realisations/*.webp
scripts/                 génération d'images, sitemaps
```

Blogue (`/blogue`, EN `/en/blog`) : articles = `BlogPost` dans `data/page-builder/blog-posts`, slugs EN dans `seo/blog-slugs.json` (source unique, voir `AGENTS.md`), page dérivée par `features/blog`. Rédaction : `docs/redaction-web.md › Articles de blogue`.

Pages zones (`/zones/<ville>`, SEO local) : une par ville dans `data/page-builder/zone-pages`, bornées par `ZONE_EN` (assertion build-time dans l'index). Ajouter une zone = les 5 endroits d'`AGENTS.md` + le fichier de données + l'index.

## Direction du projet

Le site migre de l'ancien système de pages statiques (`createStaticPage`, modules de données legacy, sections ad hoc) vers **`features/page-builder`**, piloté par registre avec blocs typés et schémas Zod.

- Étendre ou migrer vers `page-builder`; ne pas ajouter de code à l'ancienne architecture.
- En touchant une page legacy, avancer par étapes incrémentales vers les blocs et templates `page-builder`.
- Pas de sections ad hoc. La skill locale `page-builder-block-system` (`.agents/skills/`) décrit le système.

## Design (refonte 2026-09-18)

**`DESIGN.md` est la source unique** : tokens (couleurs, `--title-1…5`, `--r-control/card/panel`, durées), rôles (`text-lead`, `text-label`, `text-numeral`, `rounded-card`, `transition-ui`, `focus-ring`, `icon-pill`), états par composant. Titres via `<Heading variant>` uniquement (jamais de taille en `className` : tailwind-merge supprime l'interligne ; idem `text-lead`/`text-label` ne se combinent pas avec une couleur dans `cn()`). En-têtes de section via `SectionHeader`. Références du client : Dribbble « Construction Agency » et « NexaCargo » ; rigueur de système : Vercel Geist. Primaire `#253b2f` intouchable, jamais de doré ni de serif. `PRODUCT.md` décrit le registre/persona pour la skill `impeccable`.

**Une composition par famille de page** (zone, rénovation, à propos, processus, projets, hubs) : recettes dans `docs/redaction-web.md`. Le test `tests/duplicate-content.test.ts` interdit toute phrase ≥ 60 caractères partagée entre deux pages de même langue ; les FAQ génériques (licence, garantie) n'existent que sur l'accueil et à propos.

**Rythme des sections** : `PageRenderer` alterne automatiquement fond de page ↔ `muted` (#edf1ec) avec un filet supérieur ; ne pas forcer `frame.surface` dans les données sauf besoin précis, et jamais de fond vert plein sur une section entière.

**Texte** : le site doit se scanner, pas se lire. Toute rédaction suit `docs/redaction-web.md` (budgets par page mesurés avec `node scripts/copy-wordcount.mjs`, longueurs par champ, mots interdits, règles de clarté : un titre dit ce qu'il y a dessous, une étiquette est la question du client, une valeur est une phrase complète). Titre de hero sans deux-points ni tiret cadratin.

**Piège dev** : `globals.css` n'est pas recompilé par le serveur dev (cache Turbopack) → tuer le serveur, `rm -rf .next/dev`, relancer.

## Conventions

- **Édition de fichiers** : utiliser les outils d'édition (Edit/apply_patch). Pas de `Set-Content`, `Out-File` ni redirection `>` pour du texte source ou de config — réservé aux artefacts générés et aux binaires. Si l'édition échoue, signaler le blocage plutôt que de contourner.
- **Contenu et métadonnées dans `data/page-builder/**`**, indentation 4 espaces — jamais dans les composants.
- Slugs internes **toujours en FR**; seule l'URL EN est traduite au niveau routing.

## Déploiement

`git push origin master` déclenche un déploiement Vercel automatique (~60-75 s). Les redirections legacy, www→non-www et trailing-slash vivent dans `next.config.ts`.

## Skills locales

`impeccable` (design/UI), `seo-daily` (routine SEO GA4 + GSC + DataForSEO), `page-builder-block-system`. `render-3d` (images produit 3D des caissons via Blender) appartient à la boutique retirée — conservé sur disque pour la migration vers d-co, ne plus l'utiliser ici.
