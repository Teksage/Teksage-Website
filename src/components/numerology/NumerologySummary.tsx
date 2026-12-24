"use client";

import { useI18nConstants } from "@/hooks/useT";
import { BadgeStarIcon, LeafIcon, PlanetIcon } from "@/components/numerology/NumerologyIcons";
import { NumerologyVerdictBadge } from "@/components/numerology/NumerologyVerdictBadge";
import { NUMEROLOGY_INPUT, NUMEROLOGY_LAYOUT as L, NUMEROLOGY_SCREEN } from "@/lib/constants";
import { fillNumber } from "@/lib/numerology-input";
import type { NumerologyHeroCardProps, NumerologySummaryProps } from "@/types";
import { cn } from "@/lib/utils";

function Stat(props: NumerologyHeroCardProps) {
  return (
    <article className={L.stat}>
      <span className={L.statIcon}>{props.icon}</span>
      <span className={L.statLabel}>{props.label}</span>
      <NumerologyVerdictBadge verdict={props.verdict ?? null} label={props.verdictLabel ?? null} />
      <div className={L.statValue}>{props.value}</div>
      {props.sub ? <div className={L.statSub}>{props.sub}</div> : null}
    </article>
  );
}

export function NumerologySummary({ result, className }: NumerologySummaryProps) {
  const S = useI18nConstants(NUMEROLOGY_SCREEN);
  const arrow = NUMEROLOGY_INPUT.arrow;

  if (result.mode === "DOB") {
    return (
      <section className={cn(L.card, className)}>
        <div className={L.summaryGridDob}>
          <Stat
            icon={<LeafIcon className={L.statIconSvg} />}
            label={S.birthDayLabel}
            value={`${result.birth_day_number} ${arrow} ${result.birth_day_root}`}
            sub={result.birth_day_ruler}
          />
          <Stat
            icon={<BadgeStarIcon className={L.statIconSvg} />}
            label={S.destinyLabel}
            value={`${result.compound_sum} ${arrow} ${result.root_number}`}
            sub={result.planetary_ruler}
            verdict={result.verdict}
            verdictLabel={result.verdict_label}
          />
        </div>
      </section>
    );
  }

  const wrappedSub = result.wrapped_compound_number
    ? fillNumber(S.wrappedNote, result.wrapped_compound_number)
    : null;

  return (
    <section className={cn(L.card, className)}>
      <div className={L.summaryGrid}>
        <Stat
          icon={<BadgeStarIcon className={L.statIconSvg} />}
          label={S.compoundLabel}
          value={String(result.compound_sum)}
          sub={wrappedSub}
          verdict={result.verdict}
          verdictLabel={result.verdict_label}
        />
        <Stat
          icon={<LeafIcon className={L.statIconSvg} />}
          label={S.rootLabel}
          value={String(result.root_number)}
          sub={`${result.compound_sum} ${arrow} ${result.root_number}`}
        />
        <Stat
          icon={<PlanetIcon className={L.statIconSvg} />}
          label={S.rulerLabel}
          value={result.planetary_ruler ?? ""}
        />
      </div>
    </section>
  );
}
