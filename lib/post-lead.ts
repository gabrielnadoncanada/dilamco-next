import type { ContactFormState } from "./contact-actions";

// Les formulaires passent par une route API (/api/lead/...) et non par une
// Server Action : l'identifiant d'une Server Action change à chaque build, donc
// une page ouverte avant une mise en ligne ne pouvait plus envoyer sa demande
// (« Failed to find Server Action » dans Vercel). Une URL d'API reste stable.
export function postLead(endpoint: string, fallback: { fr: string; en: string }) {
  return async (
    _previousState: ContactFormState,
    formData: FormData,
  ): Promise<ContactFormState> => {
    const en =
      typeof document !== "undefined" && document.documentElement.lang.startsWith("en");
    try {
      const response = await fetch(endpoint, { method: "POST", body: formData });
      const state = (await response.json()) as ContactFormState;
      if (state && typeof state.status === "string") return state;
    } catch {
      // réseau coupé ou réponse illisible : on affiche le message de repli
    }
    return { status: "error", message: en ? fallback.en : fallback.fr };
  };
}
