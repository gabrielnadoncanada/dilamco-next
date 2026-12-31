# AGENTS.md

## File Editing Rule (Mandatory)

- For source and config files, use `apply_patch` for edits.
- Do not use PowerShell write commands for text edits (`Set-Content`, `Out-File`, redirection `>`), except for generated artifacts or binary files.
- If `apply_patch` fails, stop and report the blocker instead of switching to `Set-Content`.

## Project Goal

- The project is migrating from the legacy static page system (`createStaticPage`, legacy data modules, ad-hoc sections) to the new registry-driven system in `page-builder`.
- Prefer extending or migrating into `page-builder` rather than adding new code to the old static-page architecture.
- When touching legacy pages, favor incremental migration steps that move content and sections toward `page-builder` blocks and templates.

## i18n & SEO — pièges à connaître

### Traduction des slugs d'URL (FR = source, EN = /en traduit)

FR est la source interne. Les segments d'URL traduits en EN vivent dans
`seo/i18n-path.ts` (`RENOVATION_EN`, `ZONE_EN`, `BLOG_SLUG_EN` + `localizePath`).
Les slugs internes restent **toujours FR** (rénovations, zones, articles) ; seule
l'URL EN est traduite au niveau routing.
⚠️ Pour ajouter/modifier un slug traduisible, mettre à jour **5 endroits** :

1. `seo/i18n-path.ts` — map + `localizePath` (source des canonical/hreflang)
2. `i18n/routing.ts` — `pathnames` explicites par valeur (importe les maps de i18n-path)
3. `components/AppLink.tsx` — templates littéraux dérivés de la map (sinon les
   `<Link>` internes ne traduisent pas la valeur du slug ; un `[slug]` générique
   ne suffit pas, next-intl ne traduit pas les segments dynamiques)
4. `next-sitemap.config.js` **ET** `scripts/generate-image-sitemap.mjs` —
   **DUPLIQUENT** la logique en CommonJS/ESM (ne peuvent pas importer le TS) →
   mirroir à la main dans les deux, sinon les sitemaps divergent de l'app
5. `next.config.ts` — redirection 308 de l'ancien slug EN vers le nouveau

### Blogue (exception : 1 seul endroit pour le slug)

Les articles (`/blogue/<slug FR>` → `/en/blog/<slug EN>`) ne suivent PAS la règle
des 5 endroits : la map des slugs vit dans `seo/blog-slugs.json`, lue telle quelle
par `seo/i18n-path.ts`, `i18n/routing.ts`, `components/AppLink.tsx`,
`next-sitemap.config.js` et `scripts/generate-image-sitemap.mjs`. Publier un
article = une ligne dans ce JSON + `<slug>.ts` / `<slug>.en.ts` dans
`data/page-builder/blog-posts` + la paire dans son `index.ts`. Un article est un
`BlogPost` (`features/blog/model.ts`, contenu seulement) ; la page (blocs
`hero.centered-meta` → `prose.toc-aside` → FAQ → liens → CTA, Open Graph
`article`, JSON-LD BlogPosting) est dérivée par `features/blog/build-post-page.ts`.
Changer un slug déjà publié = redirection 308 dans `next.config.ts`.

### Section armoires retirée (2026-12-13)

`/espaces`, `/materiaux`, `/services/design|fabrication|installation` et
`/projets/<pièce>/*` n'existent plus : 301 vers la page de rénovation la plus
proche dans `next.config.ts` (exceptions : les fiches cuisine de Pierrefonds et
du Plateau-Mont-Royal et la fiche vanité de Laval mènent à leur page zone). La
page commerciale vit sous
`/services/renovation/commercial`. `tests/page-builder-pages.test.ts` refuse tout
lien vers ces anciennes URL. Ne pas recréer de page centrée sur les armoires.

### Métadonnées

- title/description par page = `metadata.title`/`metadata.description` dans les
  fichiers `data/page-builder/**` (indent 4 espaces), PAS dans les composants.
- Le template `%s | Dilamco` (`app/[locale]/layout.tsx`) ne s'applique PAS à la
  home (même segment que le layout) → le title de `home.ts`/`home.en.ts` doit
  contenir « | Dilamco » littéralement ; toutes les autres pages NON (doublon sinon).
- Cibles : title ≤ ~60c, meta description ≤ ~155c (sinon tronquée par Google).

### Déploiement & canonicalisation

- `git push origin master` → déploiement Vercel auto (~60-75s).
- www→non-www, `/fr/...`→sans préfixe et redirections legacy : `next.config.ts`.
- trailing-slash→sans : `middleware.ts` (`skipTrailingSlashRedirect` est actif
  pour le proxy PostHog `/ingest`, qui exige les barres finales).
- Données structurées riches déjà en place (HomeAndConstructionBusiness, FAQ,
  Service, Breadcrumb) — vérifier avant d'en rajouter.

## Skills

### Available skills

- page-builder-block-system: Registry-driven page builder for Next.js with strict type + variant blocks, Zod schemas, BlockFrame layout control, and no ad-hoc sections. Use when creating, generating, or refactoring sections into the page-builder architecture. (file: C:/laragon/www/dilamco-next/.agents/skills/page-builder-block-system/SKILL.md)
