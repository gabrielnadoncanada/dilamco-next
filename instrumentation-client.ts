import posthog from "posthog-js";
import { captureLeadAttribution } from "./lib/lead-attribution";
import { trackContactClicks } from "./lib/track-contact-clicks";

// PostHog (parcours, enregistrements de session, origine des demandes).
// Passe par le proxy /ingest (voir rewrites dans next.config.ts) pour ne pas
// être coupé par les bloqueurs de pub. Sans clé, rien n'est chargé.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  posthog.init(key, {
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    defaults: "2026-08-30",
    person_profiles: "identified_only",
    // Jamais le contenu des formulaires dans les enregistrements de session.
    session_recording: { maskAllInputs: true },
    // Même projet PostHog pour dilamco.com, rcvn.ca et loranzi.com, avec les
    // mêmes noms d'événements : `site` dit d'où vient chaque événement.
    before_send: (event) => {
      if (event) event.properties.site = "dilamco";
      return event;
    },
  });
}

captureLeadAttribution();
trackContactClicks();
