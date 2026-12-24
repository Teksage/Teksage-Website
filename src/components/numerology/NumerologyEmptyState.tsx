"use client";

import { useI18nConstants } from "@/hooks/useT";
import { LotusArt } from "@/components/numerology/NumerologyIcons";
import { NUMEROLOGY_LAYOUT as L, NUMEROLOGY_SAMPLES, NUMEROLOGY_SCREEN } from "@/lib/constants";
import type { NumerologyEmptyStateProps } from "@/types";
import { cn } from "@/lib/utils";

export function NumerologyEmptyState({ onSample, disabled, className }: NumerologyEmptyStateProps) {
  const S = useI18nConstants(NUMEROLOGY_SCREEN);
  return (
    <article className={cn(L.emptyCard, className)}>
      <LotusArt className={L.emptyArt} />
      <h2 className={L.emptyTitle}>{S.emptyTitle}</h2>
      <p className={L.emptyDescription}>{S.emptyDescription}</p>
      <div className={cn(L.pillRow, "justify-center")}>
        {NUMEROLOGY_SAMPLES.map((sample) => (
          <button
            key={sample.value}
            type="button"
            className={L.pill}
            disabled={disabled}
            onClick={() => onSample(sample.value, sample.kind)}
          >
            {sample.label}
          </button>
        ))}
      </div>
    </article>
  );
}
