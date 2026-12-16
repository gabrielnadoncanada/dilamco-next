"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { CircleCheck, Phone } from "lucide-react";

import type { ContactFormState } from "@/lib/contact-actions";
import { postLead } from "@/lib/post-lead";
import { useLeadSubmitTracking } from "@/lib/use-lead-submit-tracking";
import { LeadAttributionInput } from "@/components/forms/LeadAttributionInput";
import { AppLink as Link } from "@/components/AppLink";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { SITE } from "@/seo/schema/site";
import { QUICK_FORM_SERVICES, type QuickFormService } from "@/lib/quick-form-services";

const submitQuickLead = postLead("/api/lead/quick", {
  fr: "L'envoi a échoué. Appelez-nous ou réessayez dans un instant.",
  en: "Sending failed. Call us or try again in a moment.",
});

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
    urgent: "Pressé ? Appelez-nous au",
    services: {
      cuisine: "Cuisine",
      "salle-de-bain": "Salle de bain",
      "sous-sol": "Sous-sol",
      agrandissement: "Agrandissement",
      plancher: "Plancher",
      "portes-et-fenetres": "Portes et fenêtres",
      toiture: "Toiture",
      "apres-sinistre": "Après sinistre (eau, feu)",
      "drain-fondation": "Drain français, fondation",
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
    urgent: "In a hurry? Call us at",
    services: {
      cuisine: "Kitchen",
      "salle-de-bain": "Bathroom",
      "sous-sol": "Basement",
      agrandissement: "Home addition",
      plancher: "Flooring",
      "portes-et-fenetres": "Windows and doors",
      toiture: "Roofing",
      "apres-sinistre": "Disaster rebuild (water, fire)",
      "drain-fondation": "French drain, foundation",
      "renovation-complete": "Several rooms",
      commercial: "Commercial (offices, stores)",
      autre: "Other",
    },
  },
} as const;

const initialState: ContactFormState = { status: "idle" };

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
 */
export function QuickLeadForm(props: {
  submitLabel: string;
  service?: QuickFormService;
  city?: string;
  reference?: string;
  idPrefix?: string;
  showFullFormLink?: boolean;
  /** Réassurance sous le bouton (engagement, usage des coordonnées). */
  note?: string;
  /**
   * Courriel et message facultatifs. Retirés sur la page d'atterrissage : trois
   * champs suffisent pour rappeler, le détail se prend au téléphone.
   */
  optionalFields?: boolean;
  /** Deux colonnes dès `sm` (bande CTA) ou une seule (carte étroite du hero). */
  layout?: "two-columns" | "stacked";
  className?: string;
}) {
  const {
    idPrefix = "quick",
    showFullFormLink = true,
    optionalFields = true,
    layout = "two-columns",
  } = props;
  const locale = useLocale() === "en" ? "en" : "fr";
  const t = COPY[locale];
  const pathname = usePathname();
  const [state, action] = useActionState(submitQuickLead, initialState);
  useLeadSubmitTracking(state, idPrefix);
  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const twoCols = layout === "two-columns";
  const phoneDisplay = SITE.telephone.replace(/^\+1-/, "");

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
      <div role="status" className={cn("py-6", props.className)}>
        <p className="flex items-start gap-3 text-base font-medium">
          <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
          {state.message}
        </p>
        <p className="mt-4 pl-8 text-sm text-muted-foreground">
          {t.urgent}{" "}
          <a
            href={`tel:${SITE.telephone}`}
            className="inline-flex items-center gap-1 rounded-sm font-semibold text-foreground underline underline-offset-4 transition-ui focus-ring"
          >
            <Phone aria-hidden className="size-3.5" strokeWidth={2.25} />
            {phoneDisplay}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      action={action}
      className={cn("grid gap-4", twoCols && "sm:grid-cols-2", props.className)}
    >
      <LeadAttributionInput />
      <input type="hidden" name="locale" value={locale} />
      {props.reference && <input type="hidden" name="reference" value={props.reference} />}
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
      {optionalFields ? (
        <>
          <div className="space-y-2">
            <Label htmlFor={`${idPrefix}-courriel`}>{t.courriel}</Label>
            <Input {...field("courriel")} type="email" autoComplete="email" />
            {errorText("courriel")}
          </div>
          <div className={cn("space-y-2", twoCols && "sm:col-span-2")}>
            <Label htmlFor={`${idPrefix}-message`}>{t.message}</Label>
            <Textarea {...field("message")} rows={3} />
          </div>
        </>
      ) : null}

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
      {props.note ? (
        <p className={cn("text-xs text-muted-foreground", twoCols && "sm:col-span-2")}>
          {props.note}
        </p>
      ) : null}
    </form>
  );
}
