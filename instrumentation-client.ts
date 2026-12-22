import posthog from "posthog-js";
import { captureLeadAttribution } from "./lib/lead-attribution";
import { trackContactClicks } from "./lib/track-contact-clicks";

// PostHog (pages vues, clics d'appel et de courriel, demandes envoyées).
// Passe par le proxy /ingest (voir rewrites dans next.config.ts) pour ne pas
// être coupé par les bloqueurs de pub. Sans clé, rien n'est chargé.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  posthog.init(key, {
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    defaults: "2026-08-30",
    person_profiles: "identified_only",
    // Aucun témoin, stockage dans le navigateur ni enregistrement de session tant
    // que le site n'a pas d'avis de consentement. Réglé ici, pas dans le projet
    // PostHog, qui a les enregistrements activés. Même réglage sur les trois sites.
    persistence: "memory",
    disable_session_recording: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
    disable_surveys: true,
    // Seulement les pages vues et les événements envoyés par le code.
    autocapture: false,
    rageclick: false,
    capture_dead_clicks: false,
    capture_heatmaps: false,
    capture_exceptions: false,
    capture_performance: false,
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
