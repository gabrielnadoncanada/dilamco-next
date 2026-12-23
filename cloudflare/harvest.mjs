// Après `pnpm build` : rassemble les fichiers à servir sur Cloudflare dans
// .next/cloudflare/assets, et les règles du Worker dans .next/cloudflare/data.json.
//   public/ et .next/static       → mêmes adresses
//   pages pré-rendues (.html/.rsc) → _pages/<locale>/…  (servies par worker.mjs seulement)
// Les pages qui dépendent d'un paramètre d'URL et les pages 404 sont lues sur
// `next start`, lancé ici le temps de la copie.
import { spawn } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { dynamicPages } from "./dynamic-pages.mjs";

const APP = join(".next", "server", "app");
const OUT = join(".next", "cloudflare");
const ASSETS = join(OUT, "assets");
const PAGES = join(ASSETS, "_pages");
const LOCALES = ["fr", "en"];
const PORT = 4300;
const MAX_ASSET_BYTES = 25 * 1024 * 1024;

const json = (file) => JSON.parse(readFileSync(file, "utf8"));
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
const copy = (from, to) => {
  mkdirSync(dirname(to), { recursive: true });
  cpSync(from, to);
};
const encode = (path) => path.replace(/[^\w./-]/g, (c) => `~${c.charCodeAt(0).toString(16)}`);

rmSync(join(".next", "cloudflare"), { recursive: true, force: true });
mkdirSync(PAGES, { recursive: true });
cpSync("public", ASSETS, { recursive: true });
cpSync(join(".next", "static"), join(ASSETS, "_next", "static"), { recursive: true });

// Pages pré-rendues
const pages = {};
const keepHeaders = (headers) =>
  Object.fromEntries(
    Object.entries(headers ?? {}).filter(([k]) => !["x-next-cache-tags", "content-type"].includes(k.toLowerCase())),
  );
for (const file of walk(APP)) {
  const path = relative(APP, file).split(sep).join("/");
  if (path.endsWith(".body")) {
    copy(file, join(ASSETS, path.slice(0, -".body".length)));
    continue;
  }
  if (!/^(fr|en)([./]|$)/.test(path)) continue;
  if (path.endsWith(".html")) {
    const route = path.slice(0, -".html".length);
    const meta = json(join(APP, `${route}.meta`));
    if (meta.status && meta.status !== 200) continue;
    if (meta.postponed) throw new Error(`${route} : rendu partiel (PPR) non pris en charge par cloudflare/worker.mjs`);
    copy(file, join(PAGES, path));
    pages[`/${route}`] = { rsc: existsSync(join(APP, `${route}.rsc`)), headers: keepHeaders(meta.headers) };
  } else if (path.endsWith(".segment.rsc") || path.endsWith(".rsc")) {
    copy(file, join(PAGES, encode(path)));
  }
}
if (!pages["/fr"] || !pages["/en"]) throw new Error("Accueil FR ou EN absent du build");

// Pages dynamiques et 404
const server = spawn(process.execPath, [join("node_modules", "next", "dist", "bin", "next"), "start", "-p", String(PORT)], {
  stdio: ["ignore", "ignore", "inherit"],
});
try {
  // Agent sans exécution de scripts : Next met alors title et robots dans le <head>.
  const get = (path) => fetch(`http://localhost:${PORT}${path}`, { headers: { "User-Agent": "bingbot" }, redirect: "manual" });
  for (let i = 0; ; i++) {
    try {
      await get("/robots.txt");
      break;
    } catch (error) {
      if (i > 60) throw error;
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  const save = async (path, status, file) => {
    const response = await get(path);
    const html = await response.text();
    if (response.status !== status || !html.includes("</html>")) throw new Error(`${path} : ${response.status}, attendu ${status}`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
  };
  for (const locale of LOCALES) {
    const prefix = locale === "fr" ? "" : "/en";
    await save(`${prefix}/page-introuvable`, 404, join(PAGES, locale, "_404.html"));
    for (const page of dynamicPages) {
      const file = join(PAGES, `${locale}${page.path}`);
      await save(prefix + page.path, 200, `${file}.html`);
      for (const value of page.values) {
        await save(`${prefix}${page.path}?${page.param}=${encodeURIComponent(value)}`, 200, `${file}~${value}.html`);
      }
      pages[`/${locale}${page.path}`] = { rsc: false, headers: {} };
    }
  }
} finally {
  server.kill();
}

// Règles de next.config.ts, telles que Next les a compilées
const manifest = json(join(".next", "routes-manifest.json"));
const redirects = manifest.redirects.map((r) => {
  const has = r.has ?? [];
  if (r.missing?.length || has.length > 1 || (has[0] && (has[0].type !== "host" || !/^[\w.-]+$/.test(has[0].value)))) {
    throw new Error(`Redirection non prise en charge par cloudflare/worker.mjs : ${r.source}`);
  }
  return {
    regex: r.regex,
    params: [...r.source.matchAll(/:([A-Za-z_]\w*)/g)].map((m) => m[1]),
    destination: r.destination,
    status: r.statusCode ?? (r.permanent ? 308 : 307),
    ...(has[0] ? { host: has[0].value } : {}),
  };
});
const headers = manifest.headers.flatMap((h) => h.headers.map(({ key, value }) => [key, value]));
writeFileSync(join(OUT, "data.json"), JSON.stringify({ redirects, headers, pages }));

// En-têtes des fichiers servis sans passer par le Worker
writeFileSync(
  join(ASSETS, "_headers"),
  [
    "/*",
    ...headers.map(([k, v]) => `  ${k}: ${v}`),
    "/_next/static/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    "https://:worker.:account.workers.dev/*",
    "  X-Robots-Tag: noindex, nofollow",
    "",
  ].join("\n"),
);

const files = walk(ASSETS);
const heavy = files.filter((f) => statSync(f).size > MAX_ASSET_BYTES);
if (heavy.length) throw new Error(`Fichiers de plus de 25 Mio : ${heavy.join(", ")}`);
console.log(`Cloudflare : ${Object.keys(pages).length} pages, ${files.length} fichiers, ${redirects.length} redirections`);
