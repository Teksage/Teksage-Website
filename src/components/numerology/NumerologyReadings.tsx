"use client";

import { useI18nConstants } from "@/hooks/useT";
import { BookIcon } from "@/components/numerology/NumerologyIcons";
import { NumerologyVerdictBadge } from "@/components/numerology/NumerologyVerdictBadge";
import { NUMEROLOGY_ALL_WORDS, NUMEROLOGY_LAYOUT as L, NUMEROLOGY_SCREEN } from "@/lib/constants";
import { fillNumber } from "@/lib/numerology-input";
import type { NumerologyReadingItem, NumerologyResultSectionProps } from "@/types";
import { cn } from "@/lib/utils";

/** Readings come pre-localized from the backend corpus (no client translation). */
export function NumerologyReadings({ result, selected, className }: NumerologyResultSectionProps) {
  const S = useI18nConstants(NUMEROLOGY_SCREEN);
  const word = selected === NUMEROLOGY_ALL_WORDS ? null : result.word_breakdowns[selected];
  const items: NumerologyReadingItem[] = [];

  if (word) {
    items.push({
      title: `${word.token} — ${fillNumber(S.compoundReadingTitle, word.compound_sum)}`,
      body: word.compound_reading,
      verdict: word.verdict,
      verdictLabel: word.verdict_label,
    });
  } else {
    items.push({
      title: fillNumber(
        S.compoundReadingTitle,
        result.wrapped_compound_number ?? result.compound_sum
      ),
      body: result.compound_reading,
      verdict: result.verdict,
      verdictLabel: result.verdict_label,
    });
    items.push({
      title: `${S.rulerReadingTitle}: ${result.planetary_ruler ?? ""}`,
      body: result.ruler_reading,
    });
    if (result.mode === "DOB") {
      items.push({
        title: fillNumber(S.birthDayCompoundTitle, result.birth_day_number ?? ""),
        body: result.birth_day_compound_reading,
      });
      items.push({
        title: `${S.birthDayRulerTitle}: ${result.birth_day_ruler ?? ""}`,
        body: result.birth_day_ruler_reading,
      });
    }
  }

  const shown = items.filter((item) => item.body);
  if (shown.length === 0) return null;

  return (
    <section className={cn(L.card, className)}>
      <h2 className={L.sectionTitle}>
        <BookIcon className={L.iconSm} />
        {S.readingsTitle}
      </h2>
      <div className={L.readingList}>
        {shown.map((item) => (
          <article key={item.title} className={L.readingCard}>
            <header className={L.readingHead}>
              <h3 className={L.readingTitle}>{item.title}</h3>
              <NumerologyVerdictBadge verdict={item.verdict ?? null} label={item.verdictLabel ?? null} />
            </header>
            <p className={L.readingBody}>{item.body}</p>
          </article>
        ))}
        {result.language_fallback ? <p className={L.fallbackNotice}>{S.fallbackNotice}</p> : null}
      </div>
    </section>
  );
}
