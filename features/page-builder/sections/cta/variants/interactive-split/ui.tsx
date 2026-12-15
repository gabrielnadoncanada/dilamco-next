"use client";
import { useState } from "react";
import { useLocale } from "next-intl";
import { AppLink } from "@/components/AppLink";
import { QuickLeadForm } from "@/components/forms/QuickLeadForm";
import { lines, totals, difference, floorDifference } from "@/lib/kitchen-quotes";
import type { Props } from "./schema";

const field =
  "mt-2 block min-h-12 w-full min-w-0 rounded-control border border-input bg-background px-3 py-2 text-base font-normal text-foreground";
export function Panel({ heading, view, city }: Props) {
  const en = useLocale() === "en";
  const t = (fr: string, eng: string) => (en ? eng : fr);
  const money = (v: number) =>
    v.toLocaleString(en ? "en-CA" : "fr-CA", {
      style: "currency",
      currency: "CAD",
      maximumFractionDigits: 0,
    });
  const [budget, setBudget] = useState("");
  const [town, setTown] = useState(city ?? ("Kirkland" as string));
  const [customTown, setCustomTown] = useState("");
  const [size, setSize] = useState("");
  const [type, setType] = useState(0);
  const [plans, setPlans] = useState(0);
  const [when, setWhen] = useState(0);
  const [open, setOpen] = useState(false);
  const comparison = view === "comparison";
  const additions = [
    t("Rallonge arrière ou latérale", "Rear or side extension"),
    t("Ajout d’étage", "Second storey"),
    t("Garage attenant", "Attached garage"),
  ];
  const stages = [
    t("Je commence", "Getting started"),
    t("Croquis en main", "Sketch available"),
    t("Plans en main", "Plans available"),
  ];
  const dates = [
    t("À déterminer", "Flexible"),
    t("Dans les 6 mois", "Within 6 months"),
    t("Dans 6 à 12 mois", "In 6–12 months"),
    t("Dans plus d’un an", "Over a year from now"),
  ];
  const cityName = town === "other" ? customTown.trim() : town;
  const amount = Number(budget);
  const valid = !budget || (amount > 0 && Number.isFinite(amount));
  const validSize = !size || (Number(size) > 0 && Number(size) <= 100000);
  const summary = comparison
    ? "Cuisine · " + (budget && valid ? money(amount) + " avant taxes" : "budget à définir")
    : [
        cityName,
        additions[type],
        size && validSize ? size + " pi²" : "",
        stages[plans],
        dates[when],
      ]
        .filter(Boolean)
        .join(" · ");
  const pick = (label: string, values: string[], selected: number, update: (v: number) => void) => (
    <label>
      {label}
      <select className={field} value={selected} onChange={(e) => update(Number(e.target.value))}>
        {values.map((s, i) => (
          <option value={i} key={s}>
            {s}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="min-w-0 space-y-5">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{heading}</h2>
        {comparison ? (
          <>
            <p>
              {t(
                "Deux soumissions de Dilamco sur la Rive-Nord, en octobre 2025 et mars 2026. Même principe dans les deux cuisines, avec quartz et sans travaux de structure.",
                "Two Dilamco quotes on the North Shore, October 2025 and March 2026. Both kitchens included quartz and neither required structural work.",
              )}
            </p>
            <table className="w-full text-left text-sm tabular-nums sm:text-base">
              <caption className="pb-3 text-left text-sm">
                {t(
                  "Avant taxes, électroménagers exclus. Un tiret indique un coût intégré aux autres postes.",
                  "Before tax, appliances excluded. A dash means the cost is included elsewhere.",
                )}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{t("Poste", "Item")}</th>
                  <th scope="col" className="text-right">
                    {t("Cuisine A", "Kitchen A")}
                  </th>
                  <th scope="col" className="text-right">
                    {t("Cuisine B", "Kitchen B")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {lines.map((row) => (
                  <tr key={row[0]} className="border-t">
                    <th scope="row" className="py-2 font-normal">
                      {row[en ? 1 : 0]}
                    </th>
                    <td className="text-right whitespace-nowrap">{money(row[2])}</td>
                    <td className="text-right whitespace-nowrap">{row[3] ? money(row[3]) : "—"}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t font-semibold">
                  <th scope="row" className="pt-3">
                    Total
                  </th>
                  {totals.map((v) => (
                    <td key={v} className="pt-3 text-right whitespace-nowrap">
                      {money(v)}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
            <p>
              {t(
                "Les retouches au plancher de la cuisine A et le bois franc neuf de la cuisine B expliquent ",
                "Floor touch-ups in A versus new hardwood in B account for ",
              )}
              {money(floorDifference)}
              {t(" sur un écart de ", " of the ")}
              {money(difference)}
              {t(".", " difference.")}
            </p>
            <AppLink
              href="/blogue/cout-renovation-cuisine"
              className="font-medium underline underline-offset-4"
            >
              {t("Lire les deux soumissions en détail", "Read the detailed breakdown")}
            </AppLink>
          </>
        ) : (
          <>
            <p>
              {t(
                "Indiquez ce que vous voulez ajouter à la maison. Vous verrez quoi réunir pour en discuter, sans fournir de coordonnées.",
                "Choose what you want to add. See what to gather before the first conversation, without entering contact details.",
              )}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                {t("Ville", "City")}
                <select className={field} value={town} onChange={(e) => setTown(e.target.value)}>
                  <option>Kirkland</option>
                  <option>Beaconsfield</option>
                  <option value="other">{t("Autre ville", "Another city")}</option>
                </select>
              </label>
              {town === "other" && (
                <label>
                  {t("Votre ville", "Your city")}
                  <input
                    className={field}
                    maxLength={90}
                    value={customTown}
                    onChange={(e) => setCustomTown(e.target.value)}
                  />
                </label>
              )}
              {pick(t("Projet", "Project"), additions, type, setType)}
              <label>
                {t("Surface prévue (pi²)", "Approx. area (sq. ft.)")}
                <input
                  className={field}
                  type="number"
                  min="1"
                  max="100000"
                  placeholder={t("Si connue", "If known")}
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                />
              </label>
              {pick(t("Plans", "Plans"), stages, plans, setPlans)}
              {pick(t("Début souhaité", "Preferred start"), dates, when, setWhen)}
            </div>
          </>
        )}
      </div>
      <div className="min-w-0 space-y-5 rounded-panel border bg-card p-5 sm:p-8">
        {comparison ? (
          <>
            <h3 className="text-2xl font-semibold">
              {t("Où se situe votre budget ?", "How does your budget compare?")}
            </h3>
            <label className="block">
              {t("Budget avant taxes ($ CA)", "Pre-tax budget (CAD)")}
              <input
                className={field}
                type="number"
                min="1"
                placeholder="35000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
            </label>
            <div aria-live="polite">
              {!valid ? (
                <p>{t("Entrez un montant positif.", "Enter a positive amount.")}</p>
              ) : (
                totals.map((v, i) => (
                  <div className="mb-4" key={v}>
                    <p className="flex flex-wrap justify-between gap-1">
                      {t("Cuisine ", "Kitchen ")}
                      {i === 0 ? "A" : "B"}
                      <strong>{money(v)}</strong>
                    </p>
                    <div className="mt-2 h-2 rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: (100 * v) / totals[1] + "%" }}
                      />
                    </div>
                    {budget && (
                      <p className="mt-1 text-sm">
                        {amount === v
                          ? t("Budget identique", "Same budget")
                          : money(Math.abs(amount - v)) +
                            (amount > v
                              ? t(" de marge", " left over")
                              : t(" à prévoir en plus", " above your budget"))}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
            <p className="text-sm">
              {t(
                "Ce comparatif illustre deux devis, pas un prix moyen. Seule une visite permet de chiffrer votre cuisine.",
                "These are two quotes, not an average price. A site visit is needed to price your kitchen.",
              )}
            </p>
          </>
        ) : (
          <>
            <h3 className="text-2xl font-semibold">
              {t("Votre liste de préparation", "Your preparation checklist")}
            </h3>
            <div aria-live="polite">
              <p className="mb-4 font-medium">{summary}</p>
              <ul className="list-disc space-y-3 pl-5">
                <li>
                  {
                    [
                      t(
                        "Repérez les limites du terrain sur votre certificat de localisation et dessinez la rallonge.",
                        "Locate property lines on your survey and sketch the proposed extension.",
                      ),
                      t(
                        "Rassemblez les plans de la structure existante et situez le futur escalier.",
                        "Gather any existing structural drawings and mark the proposed stairs.",
                      ),
                      t(
                        "Indiquez la largeur de l’accès et la position de la porte vers la maison.",
                        "Mark driveway width and where the garage would connect to the house.",
                      ),
                    ][type]
                  }
                </li>
                <li>
                  {
                    [
                      t(
                        "Dessinez les pièces souhaitées avec leurs dimensions approximatives.",
                        "Sketch the rooms with approximate dimensions.",
                      ),
                      t(
                        "Ajoutez les dimensions manquantes sur votre croquis.",
                        "Add missing dimensions to your sketch.",
                      ),
                      t(
                        "Préparez la version la plus récente de vos plans, avec sa date.",
                        "Gather the most recent dated version of your plans.",
                      ),
                    ][plans]
                  }
                </li>
                <li>
                  {town === "Kirkland"
                    ? t(
                        "À Kirkland, prenez des photos des quatre façades et listez les matériaux extérieurs envisagés.",
                        "In Kirkland, take photos of all four elevations and list proposed exterior finishes.",
                      )
                    : town === "Beaconsfield"
                      ? t(
                          "À Beaconsfield, photographiez la maison depuis la rue pour montrer les façades visibles.",
                          "In Beaconsfield, take a photo from the street to document visible elevations.",
                        )
                      : t(
                          "Vérifiez les documents demandés par votre service d’urbanisme.",
                          "Check the document list with your municipal planning office.",
                        )}
                </li>
              </ul>
            </div>
            <p className="text-sm">
              {t(
                "La Ville doit confirmer la faisabilité. Les frais de permis sont distincts du budget de construction.",
                "The municipality must confirm feasibility. Permit fees are separate from construction costs.",
              )}
            </p>
            {town !== "other" && (
              <a
                className="block underline"
                href={
                  town === "Kirkland"
                    ? "https://www.ville.kirkland.qc.ca/solariums---agrandissement"
                    : "https://www.beaconsfield.ca/en/renovation-permit-and-certificate"
                }
              >
                {t("Consulter la Ville de ", "Visit the City of ")}
                {town}
              </a>
            )}
            <AppLink href="/blogue/permis-agrandissement-maison" className="block underline">
              {t("Comparer les frais de permis", "Compare permit fees")}
            </AppLink>
          </>
        )}
        {!validSize && <p role="alert">{t("Vérifiez la surface.", "Check the area.")}</p>}
        {!comparison && cityName.length < 2 && (
          <p>{t("Indiquez votre ville pour poursuivre.", "Enter your city to continue.")}</p>
        )}
        {valid && validSize && (comparison || cityName.length >= 2) && (
          <>
            <button
              type="button"
              className="min-h-12 w-full rounded-control bg-primary px-4 py-3 font-semibold text-primary-foreground"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {comparison
                ? t("Faire chiffrer ma cuisine", "Get a kitchen quote")
                : t("Faire examiner mon projet", "Request a project review")}
            </button>
            {open && (
              <QuickLeadForm
                reference={summary}
                city={comparison ? undefined : cityName}
                service={comparison ? "cuisine" : "agrandissement"}
                idPrefix={comparison ? "compare" : "review"}
                submitLabel={t("Envoyer ma demande", "Send my request")}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
