// Remplace le paquet `resend` dans le Worker : même appel `emails.send`, mais les
// pièces jointes sont encodées en base64 (le SDK les sérialise octet par octet,
// trop lent pour la limite de calcul d'un Worker).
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
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const result = await response.json().catch(() => ({}));
    if (response.ok) return { data: result, error: null };
    console.error("resend_error", response.status, result.name);
    return { data: null, error: { name: result.name ?? "application_error", message: result.message ?? "", statusCode: response.status } };
  } catch (error) {
    console.error("resend_unreachable", error instanceof Error ? error.name : "unknown");
    return { data: null, error: { name: "application_error", message: "Resend injoignable", statusCode: null } };
  }
}
