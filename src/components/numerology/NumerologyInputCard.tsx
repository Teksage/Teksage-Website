"use client";

import { useI18nConstants } from "@/hooks/useT";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NumerologyDatePicker } from "@/components/numerology/NumerologyDatePicker";
import {
  ChartIcon,
  ClockIcon,
  UserIcon,
} from "@/components/numerology/NumerologyIcons";
import { NUMEROLOGY_INPUT, NUMEROLOGY_LAYOUT as L, NUMEROLOGY_SCREEN } from "@/lib/constants";
import type { NumerologyInputCardProps } from "@/types";
import { cn } from "@/lib/utils";

const INPUT_ID = "numerology-input";
const RADIO_NAME = "numerology-kind";

export function NumerologyInputCard({
  className,
  draft,
  kind,
  inputIssue,
  inFlight,
  showCancel,
  filterNotice,
  history,
  quickFills,
  onKindChange,
  onDraftChange,
  onSubmit,
  onClear,
  onCancel,
  onAnalyzeValue,
  onHistorySelect,
}: NumerologyInputCardProps) {
  const S = useI18nConstants(NUMEROLOGY_SCREEN);
  const kinds = [
    { key: "name", label: S.kindName },
    { key: "dobNumber", label: S.kindDobNumber },
  ] as const;
  const issueMessage = inputIssue === "month" ? S.dateMonthError : inputIssue === "day" ? S.dateDayError : null;
  const visibleFills = quickFills.filter((fill) => fill.kind === kind);

  return (
    <section className={cn(L.card, className)}>
      <form
        className={L.form}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit(event);
        }}
      >
        <div className={L.labelRow}>
          <span className={L.labelIcon}>
            <UserIcon className={L.icon} />
          </span>
          <label htmlFor={INPUT_ID} className={L.label}>
            {S.inputLabel}
          </label>
        </div>

        <div role="radiogroup" aria-label={S.inputLabel} className={L.radioRow}>
          {kinds.map((option) => {
            const checked = kind === option.key;
            return (
              <label key={option.key} className={cn(L.radio, checked && L.radioActive)}>
                <input
                  type="radio"
                  name={RADIO_NAME}
                  value={option.key}
                  checked={checked}
                  disabled={inFlight}
                  className="sr-only"
                  onChange={() => onKindChange(option.key)}
                />
                <span className={cn(L.radioDot, checked && L.radioDotOn)} aria-hidden="true" />
                {option.label}
              </label>
            );
          })}
        </div>

        <div className={L.inputRow}>
          <div className={L.inputWrap}>
            <Input
              id={INPUT_ID}
              value={draft}
              maxLength={NUMEROLOGY_INPUT.maxLength}
              autoComplete="off"
              spellCheck={false}
              placeholder={NUMEROLOGY_INPUT.placeholders[kind]}
              disabled={inFlight}
              aria-invalid={Boolean(issueMessage)}
              className={cn(L.input, kind === "dobNumber" && L.inputWithCalendar)}
              onChange={(event) => onDraftChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && event.nativeEvent.isComposing) event.preventDefault();
              }}
            />
            {kind === "dobNumber" ? (
              <NumerologyDatePicker
                label={S.pickDateLabel}
                disabled={inFlight}
                onPick={onDraftChange}
              />
            ) : null}
            <button
              type="button"
              aria-label={S.clearLabel}
              className={L.clearBtn}
              disabled={inFlight || !draft}
              onClick={onClear}
            >
              {NUMEROLOGY_INPUT.clearGlyph}
            </button>
          </div>
          <div className={L.actions}>
            <Button type="submit" className={L.analyzeBtn} disabled={inFlight || !draft.trim()}>
              <ChartIcon className={L.iconSm} />
              {inFlight ? S.analyzingCta : S.analyzeCta}
            </Button>
            {inFlight && showCancel ? (
              <Button type="button" variant="outline" className={L.cancelBtn} onClick={onCancel}>
                {S.cancelCta}
              </Button>
            ) : null}
          </div>
        </div>

        {issueMessage ? (
          <p role="alert" className={L.inputError}>
            {issueMessage}
          </p>
        ) : null}

        {filterNotice ? <p className={L.filterNotice}>{S.filterNotice}</p> : null}

        {visibleFills.length > 0 ? (
          <div className={L.pillRow}>
            {visibleFills.map((fill) => (
              <button
                key={fill.label}
                type="button"
                className={L.pill}
                disabled={inFlight}
                onClick={() => onAnalyzeValue(fill.value, fill.kind)}
              >
                {fill.label}
              </button>
            ))}
          </div>
        ) : null}

        {history.length > 0 ? (
          <div className={L.historyRow}>
            <span className={L.historyLabel}>
              <ClockIcon className={L.iconSm} />
              {S.recentLabel}
            </span>
            {history.map((item) => (
              <button
                key={item.input}
                type="button"
                className={L.pill}
                disabled={inFlight}
                onClick={() => onHistorySelect(item)}
              >
                {`${item.input} (${item.result.compound_sum})`}
              </button>
            ))}
          </div>
        ) : null}
      </form>
    </section>
  );
}
