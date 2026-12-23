// Compare le Worker à `next start` sur le même build :
//   node cloudflare/check.mjs   (après `pnpm build` et `node cloudflare/harvest.mjs`)
// Toutes les pages, leurs données de navigation, les redirections de next.config.ts,
// des adresses inconnues et les formulaires vides (rien n'est envoyé).
import { spawn } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const NEXT = "http://localhost:4301";
const WORKER = "http://localhost:8788";
const data = JSON.parse(readFileSync(".next/cloudflare/data.json", "utf8"));
const manifest = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8"));
const sitemap = readdirSync("public").filter((f) => /^sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(join("public", f), "utf8")).join("");
const urls = [...new Set([...sitemap.matchAll(/(?:<loc>|href=")(https:\/\/[^<"]+)/g)].map((m) => new URL(m[1]).pathname))].filter((p) => !p.includes("."));

const run = (command, args) => spawn(command, args, { stdio: ["ignore", "ignore", "inherit"], detached: true });
const servers = [
  run(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", "4301"]),
  run("npx", ["--yes", "wrangler@4.146.0", "dev", "--port", "8788"]),
];
const wait = async (base) => {
  for (let i = 0; i < 120; i++) {
    try {
      return await fetch(`${base}/robots.txt`);
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  throw new Error(`${base} ne répond pas`);
};

const NAMES = ["location", "content-type", "vary", "set-cookie", "x-nextjs-rewritten-path", "x-nextjs-postponed", "x-nextjs-prerender", "x-nextjs-stale-time", "link", ...data.headers.map(([k]) => k.toLowerCase())];
const normal = (name, value, base) => {
  if (!value) return "";
  if (name === "location") return value.replace(base, "");
  if (name === "content-type") return value.toLowerCase().replace("; ", ";");
  // `next start` répète parfois cet en-tête.
  if (name === "x-nextjs-prerender") return value.split(", ")[0];
  if (name === "vary") return [...new Set(value.toLowerCase().split(/,\s*/))].filter((v) => v !== "accept-encoding").sort().join();
  return value;
};
let failures = 0;
const kinds = new Map();
let total = 0;
async function compare(path, init = {}, { body = true } = {}) {
  total++;
  const get = async (base) => {
    const r = await fetch(base + path, { redirect: "manual", ...init, headers: { "User-Agent": "bingbot", ...init.headers } });
    const text = await r.text();
    return { status: r.status, text, headers: Object.fromEntries(NAMES.map((n) => [n, normal(n, r.headers.get(n), base)])) };
  };
  const [a, b] = await Promise.all([get(NEXT), get(WORKER)]);
  const diff = [];
  if (a.status !== b.status) diff.push(`statut ${a.status} → ${b.status}`);
  for (const n of NAMES) if (a.headers[n] !== b.headers[n]) diff.push(`${n} « ${a.headers[n].slice(0, 90)} » → « ${b.headers[n].slice(0, 90)} »`);
  if (body && a.text !== b.text) diff.push(`contenu différent (${a.text.length} → ${b.text.length})`);
  if (diff.length) {
    failures++;
    // Une ligne par sorte de différence, avec trois exemples.
    const kind = diff.map((d) => (d.startsWith("location ") ? "location" : d.replace(/\(\d+ → \d+\)/, ""))).join(" | ");
    const example = `${init.method ?? "GET"} ${path} ${JSON.stringify(init.headers ?? {})}\n      ${diff.join("\n      ")}`;
    kinds.set(kind, [...(kinds.get(kind) ?? []), example]);
  }
}
const each = async (list, fn, size = 8) => {
  for (let i = 0; i < list.length; i += size) await Promise.all(list.slice(i, i + size).map(fn));
};

try {
  await Promise.all([wait(NEXT), wait(WORKER)]);
  const known = urls.filter(Boolean);
  await each(known, (p) => compare(p));
  await each(known, (p) => compare(`${p}?_rsc=abc12`, { headers: { rsc: "1" } }));
  await each(known, (p) => compare(`${p}?_rsc=abc12`, { headers: { rsc: "1", "next-router-prefetch": "1", "next-router-segment-prefetch": "/_tree" } }));
  await each(known, (p) => compare(`${p}/?utm_source=essai`));
  // Adresses internes : redirigées vers l'adresse traduite.
  await each(Object.keys(data.pages), (p) => compare(p, {}, { body: false }));
  const samples = manifest.redirects.filter((r) => !r.has).flatMap((r) => {
    const p = r.source.replace(/:\w+\(([^)|]+)[^)]*\)/g, "$1").replace(/:\w+[*+]/g, "a/b").replace(/:\w+/g, "a");
    return [p, `${p}?gclid=1&x=a%20b`];
  });
  await each(samples, (p) => compare(p, {}, { body: false }));
  const odd = ["/inconnu", "/en/inconnu", "/a/b/c", "/en/a/b", "/services/x", "/en/services/x", "/zones/x", "/FR", "/EN", "/fr/", "/en/", "//", "/robots.txt", "/sitemap.xml", "/llms.txt", "/icon.png", "/favicon.ico", "/absent.png", "/wp-login.php", "/api/rien", "/api/lead/contact", "/_next/rien"];
  await each(odd, (p) => compare(p, {}, { body: false }));
  await compare("/", { method: "POST", headers: { "next-action": "x" } }, { body: false });
  await compare("/", { method: "HEAD" });
  for (const p of readdirSync("app/api/lead")) {
    const form = () => { const f = new FormData(); f.set("nom", "x"); return f; };
    await compare(`/api/lead/${p}`, { method: "POST", body: form() });
    await compare(`/api/lead/${p}`, { method: "POST", body: "x", headers: { "Content-Type": "text/plain" } });
  }
  for (const list of kinds.values()) console.log(`≠ ${list.length} fois :\n    ${list.slice(0, 3).join("\n    ")}`);
  console.log(`${total} requêtes comparées, ${failures} différences`);
} finally {
  for (const s of servers) try { process.kill(-s.pid); } catch {}
}
