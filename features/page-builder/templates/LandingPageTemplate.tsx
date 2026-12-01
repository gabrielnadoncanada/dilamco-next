import { getLocale } from "next-intl/server";
import { Phone } from "lucide-react";

import type { AppLocale } from "@/i18n/routing";
import type { BuilderPageData } from "../page/definitions";
import type { Registry } from "../model/block-types";
import { PageRenderer } from "../ui/PageRenderer";
import { LEAD_FORM_ANCHOR } from "../sections/hero/variants/lead-form/ui";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { BRAND } from "@/constants/navigation";
import { SITE } from "@/seo/schema/site";

/**
 * Gabarit des pages d'atterrissage (trafic payant, noindex via
 * app/[locale]/landing/layout.tsx) : pas de menu, pas de fil d'Ariane, pas de
 * pied de page complet. Le visiteur n'a que deux sorties : appeler ou remplir
 * le formulaire. Le logo ne renvoie pas vers le site.
 */
export async function LandingPageTemplate(props: {
  data: BuilderPageData;
  blockRegistry: Registry;
}) {
  const locale = (await getLocale()) as AppLocale;
  const isEn = locale === "en";
  const phoneDisplay = SITE.telephone.replace(/^\+1-/, "");
  const { streetAddress, addressLocality, postalCode } = SITE.address;

  return (
    <>
      <header className="border-b border-border/70 bg-background">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-[clamp(20px,4vw,56px)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.src}
            alt={BRAND.alt}
            width={128}
            height={25}
            className="block h-5 w-auto md:h-[22px]"
          />
          <div className="flex items-center gap-4">
            <p className="hidden text-sm text-muted-foreground sm:block">
              {isEn ? "Mon. to Fri., 8 a.m. to 5 p.m." : "Lun. au ven., 8 h à 17 h"}
            </p>
            <a
              href={`tel:${SITE.telephone}`}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-ui focus-ring hover:bg-primary-deep"
            >
              <Phone aria-hidden className="size-4" strokeWidth={2.25} />
              {phoneDisplay}
            </a>
          </div>
        </div>
      </header>

      <main id="contenu">
        <PageRenderer blocks={props.data.blocks} blockRegistry={props.blockRegistry} />
      </main>

      <footer className="bg-ink text-ink-muted">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-[clamp(20px,4vw,56px)] py-8 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name} · {streetAddress}, {addressLocality}{" "}
            {postalCode}
          </p>
          <p>
            {isEn ? "RBQ licence" : "Licence RBQ"}{" "}
            <a
              href={SITE.rbqRegistryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm text-ink-foreground underline decoration-white/30 underline-offset-4 transition-ui focus-ring-inverse hover:decoration-white"
            >
              {SITE.rbqLicence}
            </a>
          </p>
        </div>
      </footer>

      <MobileStickyCta quoteHref={`#${LEAD_FORM_ANCHOR}`} />
    </>
  );
}
