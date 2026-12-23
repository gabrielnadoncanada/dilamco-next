# Hébergement Cloudflare

Le site est construit avec Next.js comme avant, puis servi par un Worker Cloudflare
(plan gratuit) au lieu de Vercel. Rien de ce dossier ne change `pnpm dev` ni `pnpm build`.

1. `pnpm build` : build Next normal, toutes les pages sont pré-rendues.
2. `node cloudflare/harvest.mjs` : recopie pages, scripts et images dans `.next/cloudflare/assets`,
   et les règles de `next.config.ts` (redirections, en-têtes) dans `.next/cloudflare/data.json`.
3. `npx wrangler deploy` : met en ligne `worker.mjs`, qui refait redirections, `middleware.ts`,
   navigation, page 404, formulaires et proxy PostHog.

Chaque push sur `master` lance ces étapes chez Cloudflare (Workers & Pages > le Worker > Builds).
`node cloudflare/check.mjs` compare ensuite le Worker à `next start`, adresse par adresse.

À savoir quand on modifie le site :

- Pas de rendu à la demande : une page qui lit `searchParams` doit être déclarée dans
  `dynamic-pages.mjs` avec ses valeurs, sinon le paramètre est ignoré. Pas d'ISR, de
  Server Actions ni de `next/image` optimisé.
- Une nouvelle route sous `app/api` doit être ajoutée dans `site.mjs`.
- Les redirections de `next.config.ts` ne peuvent avoir qu'une condition `has` de type `host`.
- `RESEND_API_KEY` est un secret du Worker (Settings > Variables and Secrets). Les adresses
  d'envoi et de réception sont dans `wrangler.jsonc`.
- Si un courriel de formulaire ne peut pas partir (clé absente ou refusée, Resend en panne),
  la demande est gardée au complet dans l'espace KV `COURRIELS`, puis renvoyée par le cron du
  Worker toutes les 15 minutes dès que ça remarche. `node cloudflare/check-forms.mjs` le vérifie
  sans rien envoyer.
