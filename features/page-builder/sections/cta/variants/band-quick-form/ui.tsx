"use client";

import { useLocale } from "next-intl";
import { Phone } from "lucide-react";

import { QuickLeadForm } from "@/components/forms/QuickLeadForm";
import { Heading } from "@/components/elements/heading";
import { SITE } from "@/seo/schema/site";
import type { CtaBandQuickFormProps } from "./schema";

/**
 * Bande « encre » qui ferme une page de service ou de ville avec un formulaire
 * court : nom, téléphone, type de travaux (présélectionné), le reste facultatif.
 * Le formulaire complet (budget, échéance, photos) reste sur /contact.
 */
export function CtaBandQuickForm(props: CtaBandQuickFormProps) {
  const orCall = useLocale() === "en" ? "Or call us:" : "Ou appelez-nous :";
  const phoneDisplay = SITE.telephone.replace(/^\+1-/, "");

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
            {orCall}{" "}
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
          <QuickLeadForm
            submitLabel={props.submitLabel}
            service={props.service}
            city={props.city}
            reference={props.reference}
          />
        </div>
      </div>
    </div>
  );
}
