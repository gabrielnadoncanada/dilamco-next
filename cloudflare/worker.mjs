// Worker Cloudflare qui sert le site : le build Next.js normal (`pnpm build`) est
// recopié en fichiers statiques par harvest.mjs, et ce Worker refait ce que
// l'hébergement Next faisait autour : redirections de next.config.ts,
// middleware.ts (langues, barres finales), navigation côté client (RSC), page 404,
// formulaires (/api/lead/*) et proxy PostHog (/ingest). Voir cloudflare/README.md.
import { NextRequest } from "next/server";
import middleware, { config } from "../middleware";
import data from "../.next/cloudflare/data.json";
import { NO_KEY, resendKept, tryKeyOnce } from "./resend.mjs";
import { api, dynamicPages } from "./site.mjs";

const matcher = new RegExp(`^${config.matcher[0]}$`);
const redirects = data.redirects.map((r) => ({ ...r, regex: new RegExp(r.regex, "i") }));
const FLIGHT_HEADERS = [
  "rsc",
  "next-router-state-tree",
  "next-router-prefetch",
  "next-router-segment-prefetch",
  "next-hmr-refresh",
];
const VARY = "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch";
const PAGE_CACHE = "public, max-age=0, must-revalidate";
/** Les pièces jointes sont limitées à 4 Mo par les formulaires. */
const MAX_FORM_BYTES = 6 * 1024 * 1024;

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    let response;
    try {
      response = await handle(request, url, env);
    } catch (error) {
      console.error("worker_error", url.pathname, error instanceof Error ? error.stack : error);
      response = new Response("Erreur temporaire. Réessayez dans un instant.", {
        status: 500,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      });
    }
    response = new Response(response.body, response);
    for (const [key, value] of data.headers) response.headers.set(key, value);
    // Adresse d'essai *.workers.dev : jamais dans Google.
    if (url.hostname.endsWith(".workers.dev")) response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  },
  // Renvoie les demandes gardées pendant une panne de courriel : voir resend.mjs.
  async scheduled() {
    await resendKept();
    await tryKeyOnce(); // temporaire
  },
};
export default worker;

async function handle(request, url, env) {
  url.searchParams.delete("_rsc");
  const { pathname } = url;

  const moved = matchRedirect(url);
  if (moved) return moved;

  if (/^\/ingest(\/|$)/.test(pathname)) return proxyPostHog(request, url);
  if (/^\/api(\/|$)/.test(pathname)) return callApi(request, pathname, env);
  if (pathname.startsWith("/_pages/")) return notFound(request, url, "fr", env);

  if (!matcher.test(pathname)) {
    if (!isRead(request)) return methodNotAllowed("GET, HEAD");
    const file = await env.ASSETS.fetch(request);
    return file.status === 404 ? notFound(request, url, "fr", env) : file;
  }

  const headers = new Headers(request.headers);
  for (const name of FLIGHT_HEADERS) headers.delete(name);
  const routed = await middleware(new NextRequest(url.toString(), { method: request.method, headers }));
  if (routed.headers.has("location") || routed.status >= 400) return routed;
  const rewrite = routed.headers.get("x-middleware-rewrite");
  const target = rewrite ? new URL(rewrite, url).pathname : pathname;
  if (!isRead(request)) return methodNotAllowed("GET, HEAD");
  const response = await servePage(request, url, target, env);
  const cookies = routed.headers.getSetCookie();
  if (!cookies.length) return response;
  const withCookies = new Response(response.body, response);
  for (const cookie of cookies) withCookies.headers.append("Set-Cookie", cookie);
  return withCookies;
}

// ---------------------------------------------------------------- redirections

function matchRedirect(url) {
  for (const rule of redirects) {
    if (rule.host && rule.host !== url.hostname) continue;
    const match = rule.regex.exec(url.pathname);
    if (!match) continue;
    const params = Object.fromEntries(rule.params.map((name, i) => [name, match[i + 1] ?? ""]));
    const location = rule.destination.replace(/:(\w+)[*+?]?/g, (whole, name) =>
      name in params ? params[name] : whole,
    );
    return redirect(withQuery(location.replace(/(?<!:)\/{2,}/g, "/"), url.searchParams), rule.status);
  }
  return null;
}

/** Garde les paramètres de l'URL demandée (utm, gclid) sur la destination. */
function withQuery(location, search) {
  if (![...search].length) return location;
  const [rest, hash = ""] = location.split("#");
  const [path, own = ""] = rest.split("?");
  const query = new URLSearchParams(own);
  for (const [key, value] of search) if (!new URLSearchParams(own).has(key)) query.append(key, value);
  return `${path}?${query}${hash && `#${hash}`}`;
}

function redirect(location, status) {
  return new Response(null, { status, headers: { Location: location, "Cache-Control": PAGE_CACHE } });
}

// ----------------------------------------------------------------------- pages

async function servePage(request, url, target, env) {
  const path = target.replace(/\/+$/, "");
  const page = Object.hasOwn(data.pages, path) ? data.pages[path] : null;
  if (!page) return notFound(request, url, path === "/en" || path.startsWith("/en/") ? "en" : "fr", env);

  const headers = new Headers(page.headers);
  headers.set("Cache-Control", PAGE_CACHE);
  headers.set("Vary", VARY);

  if (request.headers.get("rsc") === "1" && page.rsc) {
    if (path !== url.pathname) headers.set("x-nextjs-rewritten-path", path);
    headers.set("Content-Type", "text/x-component");
    const segment = request.headers.get("next-router-segment-prefetch");
    if (segment) {
      headers.set("x-nextjs-postponed", "2");
      headers.delete("x-nextjs-stale-time");
      const file = await asset(request, `${path}.segments/${segmentFile(segment)}`, env);
      if (file.status === 404) return new Response(null, { status: 204, headers });
      return reply(file, headers);
    }
    return reply(await asset(request, `${path}.rsc`, env), headers);
  }

  headers.set("Content-Type", "text/html; charset=utf-8");
  return reply(await asset(request, `${path}${variant(path, url.searchParams)}.html`, env), headers);
}

/** Pages rendues selon un paramètre d'URL : une version par valeur connue. */
function variant(path, search) {
  const page = dynamicPages.find((p) => path === `/fr${p.path}` || path === `/en${p.path}`);
  const values = page ? search.getAll(page.param) : [];
  return values.length === 1 && page.values.includes(values[0]) ? `~${values[0]}` : "";
}

async function notFound(request, url, locale, env) {
  if (!isRead(request)) return methodNotAllowed("GET, HEAD");
  const file = await env.ASSETS.fetch(new Request(new URL(`/_pages/${locale}/_404.html`, url), { method: request.method }));
  return new Response(file.body, {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": PAGE_CACHE, Vary: VARY },
  });
}

function asset(request, path, env) {
  const headers = new Headers();
  const etag = request.headers.get("if-none-match");
  if (etag) headers.set("If-None-Match", etag);
  return env.ASSETS.fetch(new Request(new URL(`/_pages${path}`, request.url), { method: request.method, headers }));
}

function reply(file, headers) {
  if (file.status !== 200 && file.status !== 304) throw new Error(`asset ${file.status}`);
  const etag = file.headers.get("etag");
  if (etag) headers.set("ETag", etag);
  return new Response(file.body, { status: file.status, headers });
}

/** Même encodage que harvest.mjs : les noms de segments contiennent `$`, `!`, `(`… */
function segmentFile(segment) {
  if (segment.includes("..")) return "_";
  return (
    segment.replace(/^\/+/, "").replace(/[^\w./-]/g, (c) => `~${c.charCodeAt(0).toString(16)}`) + ".segment.rsc"
  );
}

// ---------------------------------------------------------- formulaires, mesure

async function callApi(request, pathname, env) {
  const handler = Object.hasOwn(api, pathname) ? api[pathname] : null;
  if (!handler) return notFound(request, new URL(request.url), "fr", env);
  if (request.method !== "POST") return methodNotAllowed("POST");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_FORM_BYTES) {
    return new Response(null, { status: 413 });
  }
  // Sans clé, les formulaires refuseraient la demande : resend.mjs la garde.
  process.env.RESEND_API_KEY ||= NO_KEY;
  return handler(request);
}

function proxyPostHog(request, url) {
  const path = url.pathname.slice("/ingest".length) || "/";
  const host = /^\/(static|array)\//.test(path) ? "us-assets.i.posthog.com" : "us.i.posthog.com";
  const headers = new Headers(request.headers);
  for (const name of ["cookie", "host"]) headers.delete(name);
  // Comme le proxy de Vercel : PostHog situe le visiteur à partir de cette adresse.
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) headers.set("X-Forwarded-For", ip);
  return fetch(`https://${host}${path}${url.search}`, {
    method: request.method,
    headers,
    body: isRead(request) ? undefined : request.body,
    redirect: "manual",
  });
}

function isRead(request) {
  return request.method === "GET" || request.method === "HEAD";
}

function methodNotAllowed(allow) {
  return new Response(null, { status: 405, headers: { Allow: allow } });
}
