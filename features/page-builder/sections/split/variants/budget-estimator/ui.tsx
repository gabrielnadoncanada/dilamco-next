"use client";

import { useId, useMemo, useState } from "react";
import { useLocale } from "next-intl";

import { AppLink as Link } from "@/components/AppLink";
import { Heading } from "@/components/elements/heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SplitBudgetEstimatorProps } from "./schema";

/**
 * Estimateur de budget (articles de prix). Formule choisie → fourchette publiée
 * avant et avec taxes ; décisions cochées → bas ou haut de la fourchette.
 * Aucun chiffre ajouté : seulement ceux de la page et le taux de taxes.
 */
export function SplitBudgetEstimator(props: SplitBudgetEstimatorProps) {
  const locale = useLocale();
  const formulaId = useId();
  const decisionsId = useId();
  const [formula, setFormula] = useState(
    Math.min(props.defaultFormula, props.formulas.length - 1),
  );
  const [checked, setChecked] = useState<boolean[]>(() => props.decisions.map(() => false));

  const nf = useMemo(
    () => new Intl.NumberFormat(locale === "en" ? "en-CA" : "fr-CA", { maximumFractionDigits: 0 }),
    [locale],
  );
  const money = (n: number) => {
    const r = Math.round(n / 100) * 100;
    return locale === "en" ? `$${nf.format(r)}` : `${nf.format(r)} $`;
  };
  const l = props.labels;
  const f = props.formulas[formula];
  const fmt = (mult: number) => {
    const lo = money(f.min * mult);
    if (f.kind === "range" && f.max) return `${lo} ${l.to} ${money(f.max * mult)}`;
    if (f.kind === "from") return `${l.from} ${lo}`;
    if (f.kind === "about") return `${l.about} ${lo}`;
    return `${l.over} ${lo}`;
  };
  const up = props.decisions.some((d, i) => checked[i] && d.effect === "up");

  return (
    <div className="grid grid-cols-1 gap-8 text-left lg:grid-cols-[1fr_1.1fr] lg:gap-12">
      <div>
        <Heading as="h2" variant="h2" className="max-w-[640px]">
          {props.heading}
        </Heading>
        {props.intro ? <p className="text-lead mt-4 max-w-[560px]">{props.intro}</p> : null}

        <div className="mt-8 space-y-6">
          <fieldset>
            <legend id={formulaId} className="font-semibold text-foreground">
              {l.formula}
            </legend>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-labelledby={formulaId}>
              {props.formulas.map((fo, i) => (
                <button
                  key={fo.label}
                  type="button"
                  role="radio"
                  aria-checked={formula === i}
                  onClick={() => setFormula(i)}
                  className={cn(
                    "focus-ring transition-ui rounded-[var(--r-control)] border px-4 py-2 text-[0.9375rem]",
                    formula === i
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-foreground",
                  )}
                >
                  {fo.label}
                </button>
              ))}
            </div>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-soft-foreground">{f.includes}</p>
          </fieldset>

          <fieldset>
            <legend id={decisionsId} className="font-semibold text-foreground">
              {l.decisions}
            </legend>
            <ul className="mt-3 space-y-2">
              {props.decisions.map((d, i) => (
                <li key={d.label}>
                  <label className="flex cursor-pointer items-start gap-3 text-[0.9375rem] leading-relaxed text-foreground">
                    <input
                      type="checkbox"
                      checked={checked[i]}
                      onChange={(e) =>
                        setChecked((prev) => prev.map((v, j) => (j === i ? e.target.checked : v)))
                      }
                      className="mt-[3px] size-[18px] shrink-0 accent-[var(--primary)]"
                    />
                    <span>{d.label}</span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        </div>
      </div>

      <div className="rounded-card bg-ink p-6 text-ink-foreground md:p-10 lg:self-start" aria-live="polite">
        <p className="text-sm font-medium text-ink-muted">{l.beforeTax}</p>
        <p className="mt-2 font-display text-[length:var(--title-3)] leading-[1.14] font-semibold text-ink-foreground tabular-nums">
          {fmt(1)}
        </p>
        <p className="mt-6 text-sm font-medium text-ink-muted">{l.withTax}</p>
        <p className="mt-1 text-lg font-semibold tabular-nums">{fmt(1 + props.taxRate)}</p>
        {f.kind === "range" ? (
          <div className="mt-8 border-t border-white/15 pt-6">
            <p className="text-sm font-medium text-ink-muted">{l.position}</p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/15" aria-hidden>
              <div
                className={cn(
                  "h-full rounded-full bg-primary-soft transition-all duration-300",
                  up ? "ml-[55%] w-[45%]" : "w-[45%]",
                )}
              />
            </div>
            <p className="mt-3 text-ink-foreground">{up ? props.positions.high : props.positions.low}</p>
          </div>
        ) : null}
        <p className="mt-6 text-sm leading-relaxed text-ink-muted">{props.disclaimer}</p>
        {props.actions?.length ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {props.actions.map((a) => (
              <Button key={a.href} asChild variant={a.variant ?? "paper"} size="default">
                {a.href.startsWith("tel:") ? <a href={a.href}>{a.label}</a> : <Link href={a.href}>{a.label}</Link>}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
