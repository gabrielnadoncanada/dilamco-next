"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { CircleCheck, Phone } from "lucide-react";

import { submitQuickLead, type ContactFormState } from "@/lib/contact-actions";
import { useLeadSubmitTracking } from "@/lib/use-lead-submit-tracking";
import { LeadAttributionInput } from "@/components/forms/LeadAttributionInput";
import { AppLink as Link } from "@/components/AppLink";
import { Heading } from "@/components/elements/heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { SITE } from "@/seo/schema/site";
import type { CtaBandQuickFormProps } from "./schema";
import { QUICK_FORM_SERVICES } from "./schema";

const COPY = {
  fr: {
    nom: "Nom",
    telephone: "Téléphone",
    courriel: "Courriel (facultatif)",
    espace: "Type de travaux",
    choose: "Choisir…",
    ville: "Ville",
    message: "Votre projet en une phrase (facultatif)",
    sending: "Envoi en cours…",
    orCall: "Ou appelez-nous :",
    fullForm: "Formulaire complet avec photos",
    services: {
      cuisine: "Cuisine",
      "salle-de-bain": "Salle de bain",
      "sous-sol": "Sous-sol",
      agrandissement: "Agrandissement",
      plancher: "Plancher",
      "portes-et-fenetres": "Portes et fenêtres",
      toiture: "Toiture",
      "apres-sinistre": "Après sinistre (eau, feu)",
      "renovation-complete": "Plusieurs pièces",
      autre: "Autre",
    },
  },
  en: {
    nom: "Name",
    telephone: "Phone",
    courriel: "Email (optional)",
    espace: "Type of work",
    choose: "Choose…",
    ville: "City",
    message: "Your project in one sentence (optional)",
    sending: "Sending…",
    orCall: "Or call us:",
    fullForm: "Full form with photos",
    services: {
      cuisine: "Kitchen",
      "salle-de-bain": "Bathroom",
      "sous-sol": "Basement",
      agrandissement: "Home addition",
      plancher: "Flooring",
      "portes-et-fenetres": "Windows and doors",
      toiture: "Roofing",
      "apres-sinistre": "Disaster rebuild (water, fire)",
      "renovation-complete": "Several rooms",
      autre: "Other",
    },
  },
} as const;

const initialState: ContactFormState = { status: "idle" };

function SubmitButton({ label, sending }: { label: string; sending: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="xl" className="w-full sm:w-auto" disabled={pending}>
      {pending ? sending : label}
    </Button>
  );
}

/**
 * Bande « encre » qui ferme une page de service ou de ville avec un formulaire
 * court : nom, téléphone, type de travaux (présélectionné), le reste facultatif.
 * Le formulaire complet (budget, échéance, photos) reste sur /contact.
 */
export function CtaBandQuickForm(props: CtaBandQuickFormProps) {
  const locale = useLocale() === "en" ? "en" : "fr";
  const t = COPY[locale];
  const pathname = usePathname();
  const [state, action] = useActionState(submitQuickLead, initialState);
  useLeadSubmitTracking(state, "quick");
  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const phoneDisplay = SITE.telephone.replace(/^\+1-/, "");

  const field = (name: string) => ({
    id: `quick-${name}`,
    name,
    "aria-invalid": Boolean(errors[name]) || undefined,
    "aria-describedby": errors[name] ? `quick-${name}-error` : undefined,
  });
  const errorText = (name: string) =>
    errors[name] ? (
      <p id={`quick-${name}-error`} className="text-xs text-destructive">
        {errors[name]}
      </p>
    ) : null;

  return (
    <div className="relative overflow-hidden rounded-panel bg-ink px-6 py-12 text-left text-ink-foreground sm:px-10 sm:py-16 lg:px-14 lg:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-[380px] rounded-full bg-primary/40 blur-3xl"
      />
      <div className="relative grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <Heading as="h2" variant="h1" className="text-ink-foreground">
            {props.heading}
          </Heading>
          {props.intro ? (
            <p className="text-lead mt-4 text-ink-muted">{props.intro}</p>
          ) : null}
          <p className="mt-8 text-sm text-ink-muted">
            {t.orCall}{" "}
            <a
              href={`tel:${SITE.telephone}`}
              className="inline-flex items-center gap-1.5 rounded-sm font-semibold text-ink-foreground underline decoration-white/30 underline-offset-4 transition-ui focus-ring-inverse hover:decoration-white"
            >
              <Phone aria-hidden className="size-3.5" strokeWidth={2.25} />
              {phoneDisplay}
            </a>
          </p>
        </div>

        <div className="rounded-card bg-card p-5 text-foreground sm:p-7 lg:col-span-7">
          {state.status === "success" ? (
            <p
              role="status"
              className="flex items-start gap-3 py-6 text-base font-medium"
            >
              <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
              {state.message}
            </p>
          ) : (
            <form action={action} className="grid gap-4 sm:grid-cols-2">
              <LeadAttributionInput />
              <input type="hidden" name="locale" value={locale} />
              <input type="hidden" name="page" value={pathname} />
              {props.city ? <input type="hidden" name="ville" value={props.city} /> : null}
              <input
                type="text"
                name="site_web"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-10000px]"
              />

              <div className="space-y-2">
                <Label htmlFor="quick-nom">{t.nom}</Label>
                <Input {...field("nom")} autoComplete="name" required minLength={2} />
                {errorText("nom")}
              </div>
              <div className="space-y-2">
                <Label htmlFor="quick-telephone">{t.telephone}</Label>
                <Input {...field("telephone")} type="tel" autoComplete="tel" required minLength={7} />
                {errorText("telephone")}
              </div>
              <div className="space-y-2">
                <Label htmlFor="quick-espace">{t.espace}</Label>
                <select
                  {...field("espace")}
                  required
                  defaultValue={props.service ?? ""}
                  className={cn(
                    "h-12 w-full min-w-0 rounded-control border border-input bg-background px-4 text-base outline-none transition-colors md:text-sm",
                    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                    "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
                  )}
                >
                  <option value="" disabled>
                    {t.choose}
                  </option>
                  {QUICK_FORM_SERVICES.map((value) => (
                    <option key={value} value={value}>
                      {t.services[value]}
                    </option>
                  ))}
                </select>
                {errorText("espace")}
              </div>
              <div className="space-y-2">
                <Label htmlFor="quick-courriel">{t.courriel}</Label>
                <Input {...field("courriel")} type="email" autoComplete="email" />
                {errorText("courriel")}
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="quick-message">{t.message}</Label>
                <Textarea {...field("message")} rows={3} />
              </div>

              {state.status === "error" ? (
                <p role="alert" className="text-sm text-destructive sm:col-span-2">
                  {state.message}
                </p>
              ) : null}

              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <SubmitButton label={props.submitLabel} sending={t.sending} />
                <Link
                  href="/contact"
                  className="rounded-sm text-sm font-medium text-muted-foreground underline underline-offset-4 transition-ui focus-ring hover:text-foreground"
                >
                  {t.fullForm}
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
