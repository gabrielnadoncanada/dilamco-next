"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { CircleCheck } from "lucide-react";

import { submitQuickLead, type ContactFormState } from "@/lib/contact-actions";
import { useLeadSubmitTracking } from "@/lib/use-lead-submit-tracking";
import { LeadAttributionInput } from "@/components/forms/LeadAttributionInput";
import { AppLink as Link } from "@/components/AppLink";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

import { QUICK_FORM_SERVICES, type QuickFormService } from "@/lib/quick-form-services";

const COPY = {
  fr: {
    nom: "Nom",
    telephone: "Téléphone",
    courriel: "Courriel (facultatif)",
    espace: "Type de travaux",
    choose: "Choisir…",
    message: "Votre projet en une phrase (facultatif)",
    sending: "Envoi en cours…",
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
      commercial: "Commercial (bureaux, commerces)",
      autre: "Autre",
    },
  },
  en: {
    nom: "Name",
    telephone: "Phone",
    courriel: "Email (optional)",
    espace: "Type of work",
    choose: "Choose…",
    message: "Your project in one sentence (optional)",
    sending: "Sending…",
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
      commercial: "Commercial (offices, stores)",
      autre: "Other",
    },
  },
} as const;

const initialState: ContactFormState = { status: "idle" };

function isQuickFormService(value: string | null): value is QuickFormService {
  return value !== null && (QUICK_FORM_SERVICES as readonly string[]).includes(value);
}

function SubmitButton({
  label,
  sending,
  fullWidth,
}: {
  label: string;
  sending: string;
  fullWidth: boolean;
}) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      size="xl"
      className={cn("w-full", !fullWidth && "sm:w-auto")}
      disabled={pending}
    >
      {pending ? sending : label}
    </Button>
  );
}

/**
 * Formulaire court (nom, téléphone, type de travaux ; courriel et message
 * facultatifs) branché sur `submitQuickLead`. Partagé par la bande CTA des
 * pages de service et de ville et par le hero de la page d'atterrissage.
 *
 * `serviceQueryParam` : nom d'un paramètre d'URL qui présélectionne le type de
 * travaux (ex. `?travaux=salle-de-bain` depuis un groupe d'annonces).
 */
export function QuickLeadForm(props: {
  submitLabel: string;
  service?: QuickFormService;
  city?: string;
  idPrefix?: string;
  showFullFormLink?: boolean;
  serviceQueryParam?: string;
  /** Deux colonnes dès `sm` (bande CTA) ou une seule (carte étroite du hero). */
  layout?: "two-columns" | "stacked";
  className?: string;
}) {
  const {
    idPrefix = "quick",
    showFullFormLink = true,
    layout = "two-columns",
  } = props;
  const locale = useLocale() === "en" ? "en" : "fr";
  const t = COPY[locale];
  const pathname = usePathname();
  const [state, action] = useActionState(submitQuickLead, initialState);
  useLeadSubmitTracking(state, idPrefix);
  const selectRef = useRef<HTMLSelectElement>(null);
  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const twoCols = layout === "two-columns";

  useEffect(() => {
    if (!props.serviceQueryParam || !selectRef.current) return;
    const value = new URLSearchParams(window.location.search).get(
      props.serviceQueryParam,
    );
    if (isQuickFormService(value)) selectRef.current.value = value;
  }, [props.serviceQueryParam]);

  const field = (name: string) => ({
    id: `${idPrefix}-${name}`,
    name,
    "aria-invalid": Boolean(errors[name]) || undefined,
    "aria-describedby": errors[name] ? `${idPrefix}-${name}-error` : undefined,
  });
  const errorText = (name: string) =>
    errors[name] ? (
      <p id={`${idPrefix}-${name}-error`} className="text-xs text-destructive">
        {errors[name]}
      </p>
    ) : null;

  if (state.status === "success") {
    return (
      <p
        role="status"
        className={cn("flex items-start gap-3 py-6 text-base font-medium", props.className)}
      >
        <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
        {state.message}
      </p>
    );
  }

  return (
    <form
      action={action}
      className={cn("grid gap-4", twoCols && "sm:grid-cols-2", props.className)}
    >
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
        <Label htmlFor={`${idPrefix}-nom`}>{t.nom}</Label>
        <Input {...field("nom")} autoComplete="name" required minLength={2} />
        {errorText("nom")}
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${idPrefix}-telephone`}>{t.telephone}</Label>
        <Input
          {...field("telephone")}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          required
          minLength={7}
        />
        {errorText("telephone")}
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${idPrefix}-espace`}>{t.espace}</Label>
        <select
          {...field("espace")}
          ref={selectRef}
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
        <Label htmlFor={`${idPrefix}-courriel`}>{t.courriel}</Label>
        <Input {...field("courriel")} type="email" autoComplete="email" />
        {errorText("courriel")}
      </div>
      <div className={cn("space-y-2", twoCols && "sm:col-span-2")}>
        <Label htmlFor={`${idPrefix}-message`}>{t.message}</Label>
        <Textarea {...field("message")} rows={3} />
      </div>

      {state.status === "error" ? (
        <p role="alert" className={cn("text-sm text-destructive", twoCols && "sm:col-span-2")}>
          {state.message}
        </p>
      ) : null}

      <div
        className={cn(
          "flex flex-col gap-4",
          twoCols && "sm:col-span-2 sm:flex-row sm:items-center sm:justify-between",
        )}
      >
        <SubmitButton label={props.submitLabel} sending={t.sending} fullWidth={!twoCols} />
        {showFullFormLink ? (
          <Link
            href="/contact"
            className="rounded-sm text-sm font-medium text-muted-foreground underline underline-offset-4 transition-ui focus-ring hover:text-foreground"
          >
            {t.fullForm}
          </Link>
        ) : null}
      </div>
    </form>
  );
}
