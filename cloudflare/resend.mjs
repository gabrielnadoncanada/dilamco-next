// Remplace le paquet `resend` dans le Worker : même appel `emails.send`, mais les
// pièces jointes sont encodées en base64 (le SDK les sérialise octet par octet,
// trop lent pour la limite de calcul d'un Worker).
//
// Filet : si le courriel ne peut pas partir (clé absente ou refusée, Resend en
// panne), il est gardé au complet dans l'espace KV COURRIELS, et le cron du Worker
// le renvoie dès que ça remarche. Le visiteur voit la confirmation habituelle.
import { env } from "cloudflare:workers";

/** Mise à la place de la clé absente, pour que les formulaires se rendent ici. */
export const NO_KEY = "cle-absente";
const PREFIX = "attente/";
/** Un renvoi compte trois appels ; un Worker gratuit en fait 50 au maximum. */
const PER_RUN = 10;

export class Resend {
  constructor(key) {
    this.emails = { send: (message) => send(key, message) };
  }
}

async function send(key, { replyTo, attachments, ...message }) {
  const body = {
    ...message,
    ...(replyTo ? { reply_to: replyTo } : {}),
    ...(attachments?.length
      ? {
          attachments: attachments.map(({ content, contentType, ...file }) => ({
            ...file,
            content: typeof content === "string" ? content : Buffer.from(content).toString("base64"),
            ...(contentType ? { content_type: contentType } : {}),
          })),
        }
      : {}),
  };
  const result = key === NO_KEY ? failure("missing_api_key", 401) : await post(key, JSON.stringify(body));
  if (!result.error || !canRetry(result.error.statusCode)) return result;
  return (await keep(body)) ?? result;
}

async function post(key, body, id) {
  try {
    const response = await fetch(`${process.env.RESEND_BASE_URL ?? "https://api.resend.com"}/emails`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        ...(id ? { "Idempotency-Key": id } : {}),
      },
      body,
    });
    const result = await response.json().catch(() => ({}));
    if (response.ok) return { data: result, error: null };
    console.error("resend_error", response.status, result.name);
    return failure(result.name, response.status, result.message);
  } catch (error) {
    console.error("resend_unreachable", error instanceof Error ? error.name : "unknown");
    return failure("application_error", null, "Resend injoignable");
  }
}

function failure(name = "application_error", statusCode = null, message = "") {
  return { data: null, error: { name, message, statusCode } };
}

/** Clé, quota ou panne : ça peut remarcher. Un courriel invalide (400, 422), non. */
function canRetry(status) {
  return status === null || [401, 403, 408, 429].includes(status) || status >= 500;
}

/** Garde le courriel ; null si l'espace KV ne répond pas (l'erreur est alors montrée). */
async function keep(body) {
  const now = new Date();
  const when = now.toLocaleString("fr-CA", { timeZone: "America/Toronto", dateStyle: "long", timeStyle: "short" });
  const note = `Demande reçue le ${when}. L'envoi a été retardé par une panne de courriel du site.`;
  const id = `${PREFIX}${now.toISOString()}-${crypto.randomUUID()}`;
  try {
    await env.COURRIELS.put(
      id,
      JSON.stringify({
        ...body,
        ...(body.text ? { text: `${note}\n\n${body.text}` } : {}),
        ...(body.html ? { html: `<p>${note}</p>${body.html}` } : {}),
      }),
    );
    console.warn("courriel_garde", id);
    return { data: { id }, error: null };
  } catch (error) {
    console.error("courriel_perdu", error instanceof Error ? error.message : "unknown");
    return null;
  }
}

/** Appelé par le cron : renvoie les courriels gardés, les plus vieux d'abord. */
export async function resendKept() {
  const key = process.env.RESEND_API_KEY;
  if (!key || key === NO_KEY) return;
  const { keys } = await env.COURRIELS.list({ prefix: PREFIX, limit: PER_RUN });
  for (const { name } of keys) {
    const body = await env.COURRIELS.get(name);
    if (body === null) continue;
    // Le même identifiant évite un doublon si l'effacement échoue après l'envoi.
    const { error } = await post(key, body, name);
    if (!error) {
      await env.COURRIELS.delete(name);
      console.log("courriel_renvoye", name);
    } else if (canRetry(error.statusCode)) return;
  }
}

/**
 * Essai unique de la clé en place, à retirer une fois le résultat lu : un courriel
 * de l'expéditeur du site vers l'adresse d'essai de Resend, qui n'est à personne.
 * Le résultat (code et message, jamais la clé) reste dans COURRIELS sous « essai/ ».
 */
export async function tryKeyOnce() {
  const key = process.env.RESEND_API_KEY;
  const name = "essai/cle-2026-12";
  if (!key || key === NO_KEY || (await env.COURRIELS.get(name)) !== null) return;
  // Noté avant l'envoi : même si la suite échoue, il ne part jamais deux fois.
  await env.COURRIELS.put(name, JSON.stringify({ etat: "commencé", date: new Date().toISOString() }));
  const message = {
    from: process.env.RESEND_FROM_EMAIL,
    to: "delivered@resend.dev",
    subject: "Essai de la clé du site",
    text: "Essai automatique après le déménagement du site. Rien à faire.",
  };
  const { data, error } = await post(key, JSON.stringify(message), name);
  await env.COURRIELS.put(
    name,
    JSON.stringify({ etat: error ? "refusé" : "accepté", id: data?.id, erreur: error, date: new Date().toISOString() }),
  );
}
