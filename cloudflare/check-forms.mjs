// Vérifie que les demandes des formulaires ne se perdent pas quand les courriels ne
// partent pas :  node cloudflare/check-forms.mjs   (après build et harvest.mjs)
// Tout reste sur cette machine : un faux Resend reçoit les envois, rien ne sort.
import { spawn } from "node:child_process";
import { readdirSync, rmSync } from "node:fs";
import { createServer } from "node:http";

const BASE = "http://localhost:8789";
const STATE = ".next/cloudflare/essai-formulaires";
const JPEG = new Uint8Array(3 * 1024 * 1024).fill(7);
JPEG.set([0xff, 0xd8, 0xff]);
const photo = () => new File([JPEG], "photo.jpg", { type: "image/jpeg" });

const forms = {
  contact: { nom: "Essai Formulaire", courriel: "essai@example.com", telephone: "514 555 0100", ville: "Montréal", espace: "autre", budget: "a-discuter", echeance: "flexible", message: "Essai é <b>" },
  quick: { nom: "Essai Rapide", telephone: "514 555 0100", espace: "autre", page: "/essai" },
  callback: { name: "Essai Rappel", phone: "514 555 0100", city: "Montréal", kind: "autre", page: "/essai", message: "Essai é" },
};
const routes = readdirSync("app/api/lead");

let status = 200;
let received = [];
const resend = createServer(async (request, response) => {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  if (status === 200) received.push({ ...JSON.parse(Buffer.concat(chunks)), id: request.headers["idempotency-key"], auth: request.headers.authorization });
  response.writeHead(status, { "Content-Type": "application/json" }).end(JSON.stringify(status === 200 ? { id: "essai" } : { name: `essai_${status}` }));
}).listen(4402);

let server;
async function start(vars) {
  server = spawn("npx", ["--yes", "wrangler@4.146.0", "dev", "--port", "8789", "--persist-to", STATE, "--var", "RESEND_BASE_URL:http://localhost:4402", ...vars.flatMap((v) => ["--var", v])], { stdio: ["ignore", "ignore", "inherit"], detached: true });
  for (let i = 0; i < 120; i++) {
    try {
      return await fetch(`${BASE}/robots.txt`);
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  throw new Error("le Worker ne répond pas");
}
const stop = () => new Promise((done) => {
  server.once("exit", () => setTimeout(done, 2000));
  process.kill(-server.pid);
});

async function submit(route) {
  const form = new FormData();
  for (const [key, value] of Object.entries(forms[route])) form.set(key, value);
  if (route === "contact") {
    form.set("type_projet", routes.includes("quick") ? "renovation" : "maison");
    if (routes.includes("quick")) form.append("fichiers", photo());
  }
  if (route === "callback") form.set("photo", photo());
  return (await (await fetch(`${BASE}/api/lead/${route}`, { method: "POST", body: form })).json()).status;
}
const cron = async () => (await fetch(`${BASE}/cdn-cgi/local/scheduled?cron=*/15+*+*+*+*`)).text();

let failures = 0;
function expect(label, actual, wanted) {
  const ok = JSON.stringify(actual) === JSON.stringify(wanted);
  if (!ok) failures++;
  console.log(`${ok ? "ok" : "ÉCHEC"}  ${label}${ok ? "" : ` : ${JSON.stringify(actual)} au lieu de ${JSON.stringify(wanted)}`}`);
}
const submitAll = async () => {
  const results = [];
  for (const route of routes) results.push(await submit(route));
  return results;
};
const all = (value) => routes.map(() => value);

rmSync(STATE, { recursive: true, force: true });
try {
  await start([]);
  expect("sans clé, chaque demande est acceptée", await submitAll(), all("success"));
  expect("sans clé, le cron passe sans erreur", await cron(), "ok");
  expect("sans clé, rien n'est envoyé", received.length, 0);
  await stop();

  await start(["RESEND_API_KEY:essai"]);
  status = 500;
  expect("Resend en panne, chaque demande est acceptée", await submitAll(), all("success"));
  expect("Resend en panne, le cron garde tout", [await cron(), received.length], ["ok", 0]);
  status = 422;
  expect("courriel refusé pour de bon, l'erreur est montrée", await submitAll(), all("error"));
  status = 200;
  expect("clé en place, le cron passe sans erreur", await cron(), "ok");
  expect("clé en place, toutes les demandes gardées partent", received.length, routes.length * 2);
  expect("avec la vraie clé", received.every((m) => m.auth === "Bearer essai"), true);
  expect("chacune une seule fois", new Set(received.map((m) => m.id)).size, routes.length * 2);
  expect("avec la date de réception", received.every((m) => m.text.startsWith("Demande reçue le ") && m.text.includes("Essai")), true);
  const files = received.flatMap((m) => m.attachments ?? []);
  expect("avec les photos au complet", files.map((f) => Buffer.from(f.content, "base64").equals(Buffer.from(JPEG))), [true, true]);
  received = [];
  await cron();
  expect("puis plus rien n'est gardé", received.length, 0);
  expect("les nouvelles demandes partent tout de suite", [await submitAll(), received.length], [all("success"), routes.length]);
  expect("sans la mention de retard", received.some((m) => m.text.includes("retardé")), false);
} finally {
  await stop().catch(() => {});
  resend.close();
  rmSync(STATE, { recursive: true, force: true });
}
console.log(failures ? `${failures} vérifications ratées` : "Formulaires : tout est bon");
process.exitCode = failures ? 1 : 0;
