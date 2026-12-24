"use client";

import { useI18nConstants } from "@/hooks/useT";
import { ListIcon, LotusArt, StarIcon } from "@/components/numerology/NumerologyIcons";
import { NumerologyVerdictBadge } from "@/components/numerology/NumerologyVerdictBadge";
import {
  NUMEROLOGY_ALL_WORDS,
  NUMEROLOGY_INPUT,
  NUMEROLOGY_LAYOUT as L,
  NUMEROLOGY_SCREEN,
} from "@/lib/constants";
import { fillNumber } from "@/lib/numerology-input";
import type { NumerologyResultSectionProps } from "@/types";
import { cn } from "@/lib/utils";

/** NAME mode only. Switching chips is local state — 0 API calls. */
export function NumerologyWordBreakdown({
  result,
  selected,
  onSelect,
  className,
}: NumerologyResultSectionProps) {
  const S = useI18nConstants(NUMEROLOGY_SCREEN);
  const words = result.word_breakdowns;
  if (result.mode !== "NAME" || words.length === 0) return null;
  const visible = selected === NUMEROLOGY_ALL_WORDS ? words : [words[selected]];

  const dot = NUMEROLOGY_INPUT.separator;
  const chips = [
    {
      key: NUMEROLOGY_ALL_WORDS,
      title: `${S.overallChip}: ${result.compound_sum}`,
      sub: `${fillNumber(S.rootShort, result.root_number)} ${dot} ${result.planetary_ruler ?? ""}`,
      verdict: result.verdict,
      verdictLabel: result.verdict_label,
    },
    ...words.map((word, index) => ({
      key: index,
      title: `${word.token} = ${word.compound_sum}`,
      sub: `${fillNumber(S.rootShort, word.root_number)} ${dot} ${word.ruler ?? ""}`,
      verdict: word.verdict,
      verdictLabel: word.verdict_label,
    })),
  ];

  return (
    <section className={cn(L.card, className)}>
      <h2 className={L.sectionTitle}>
        <ListIcon className={L.iconSm} />
        {S.breakdownTitle}
      </h2>
      <div className={L.chipGrid} role="radiogroup" aria-label={S.breakdownTitle}>
        {chips.map((chip) => (
          <button
            key={chip.key}
            type="button"
            role="radio"
            aria-checked={selected === chip.key}
            className={cn(L.chip, selected === chip.key && L.chipActive)}
            onClick={() => onSelect(chip.key)}
          >
            <span className={L.chipTitle}>
              {chip.key === NUMEROLOGY_ALL_WORDS ? <StarIcon className={L.chipStar} /> : null}
              {chip.title}
              <NumerologyVerdictBadge verdict={chip.verdict} label={chip.verdictLabel} />
            </span>
            <span className={L.chipSub}>{chip.sub}</span>
            {chip.key === NUMEROLOGY_ALL_WORDS ? <LotusArt className={L.chipArt} /> : null}
          </button>
        ))}
      </div>
      <div className={L.lettersWrap}>
        {visible.map((word) => (
          <div key={word.token} className={L.wordGroup}>
            {word.letters.map((letter, index) => (
              <span key={`${word.token}-${index}`} className={L.letterBox}>
                <span className={L.letterChar}>{letter.character}</span>
                <span className={L.letterValue}>{letter.value}</span>
              </span>
            ))}
            <span className={L.wordSum}>{`= ${word.compound_sum}`}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
