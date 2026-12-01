import Image from "next/image";
import { Check, Phone } from "lucide-react";

import { QuickLeadForm } from "@/components/forms/QuickLeadForm";
import { ReviewProof } from "@/components/ReviewProof";
import { Heading } from "@/components/elements/heading";
import { Button } from "@/components/ui/button";
import { SITE } from "@/seo/schema/site";
import type { HeroLeadFormProps } from "./schema";

/** Ancre du formulaire, visée par la barre d'action mobile de la page d'atterrissage. */
export const LEAD_FORM_ANCHOR = "soumission";

/**
 * Hero de page d'atterrissage (trafic payant) : photo réelle dans un panneau
 * encre, promesse et faits à gauche, formulaire court à droite dès le premier
 * écran. Sur mobile, le formulaire suit directement le bouton d'appel.
 */
export function HeroLeadForm(props: HeroLeadFormProps) {
  const phoneDisplay = SITE.telephone.replace(/^\+1-/, "");

  return (
    <div className="relative isolate overflow-hidden rounded-panel bg-ink p-5 text-white sm:p-10 lg:p-14">
      <Image
        src={props.image.src}
        alt={props.image.alt}
        fill
        priority
        fetchPriority="high"
        className="-z-20 object-cover"
        sizes="(min-width: 1440px) 1376px, 96vw"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgb(21_25_26/86%)_0%,rgb(21_25_26/70%)_48%,rgb(21_25_26/40%)_100%)]"
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          {props.eyebrow ? (
            <p className="text-label text-white/75">{props.eyebrow}</p>
          ) : null}
          <Heading
            as="h1"
            variant="h1"
            className="mt-4 max-w-[16ch] text-white [text-shadow:0_2px_24px_rgb(0_0_0/25%)] max-sm:[text-wrap:pretty]"
          >
            {props.heading}
          </Heading>
          <p className="text-lead mt-5 max-w-[44ch] text-white/88">
            {props.description}
          </p>

          <ul className="mt-7 space-y-3">
            {props.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[15px] text-white/90">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                  <Check aria-hidden className="size-3" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Button asChild size="xl" variant="paper" className="w-full sm:w-auto">
              <a href={`tel:${SITE.telephone}`}>
                <Phone aria-hidden className="size-4" strokeWidth={2.25} />
                {props.callLabel} {phoneDisplay}
              </a>
            </Button>
            <ReviewProof tone="inverse" />
          </div>
        </div>

        <div
          id={LEAD_FORM_ANCHOR}
          className="scroll-mt-24 rounded-card bg-card p-5 text-foreground shadow-[0_24px_60px_-28px_rgb(0_0_0/55%)] sm:p-7 lg:col-span-5"
        >
          <Heading as="h2" variant="h3">
            {props.form.heading}
          </Heading>
          {props.form.intro ? (
            <p className="mt-2 text-sm text-muted-foreground">{props.form.intro}</p>
          ) : null}
          <QuickLeadForm
            className="mt-5"
            idPrefix="landing"
            layout="stacked"
            showFullFormLink={false}
            optionalFields={false}
            submitLabel={props.form.submitLabel}
            service={props.form.service}
            note={props.form.note}
          />
        </div>
      </div>
    </div>
  );
}
