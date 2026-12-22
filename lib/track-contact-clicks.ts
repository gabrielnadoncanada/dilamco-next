import posthog from "posthog-js";

// Écoute globale des clics sur les liens `tel:` et `mailto:` (header, footer,
// CTA…). Pousse `phone_click` / `email_click` dans le dataLayer GTM — à relier
// à une balise GA4 dans GTM, comme `lead_submit` — et dans PostHog.
export function trackContactClicks() {
  document.addEventListener(
    "click",
    (event) => {
      const link = (event.target as Element | null)?.closest?.(
        'a[href^="tel:"], a[href^="mailto:"]',
      );
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const page = window.location.pathname;
      const isPhone = href.startsWith("tel:");
      const name = isPhone ? "phone_click" : "email_click";
      const properties = isPhone ? { phone: href.slice(4), page } : { page };
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({
        event: name,
        ...properties,
      });
      if (posthog.__loaded) posthog.capture(name, properties);
    },
    { capture: true },
  );
}
