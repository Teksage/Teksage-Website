"use client";

import { useI18nConstants } from "@/hooks/useT";
import { useActiveProfileDisplay } from "@/hooks/useActiveProfileDisplay";
import { useNumerology } from "@/hooks/useNumerology";
import { useChartDateOfBirth } from "@/hooks/useChartDateOfBirth";
import { NumerologyEmptyState } from "@/components/numerology/NumerologyEmptyState";
import { NumerologyInputCard } from "@/components/numerology/NumerologyInputCard";
import { NumerologyReadings } from "@/components/numerology/NumerologyReadings";
import { NumerologyStatusBanner } from "@/components/numerology/NumerologyStatusBanner";
import { NumerologySummary } from "@/components/numerology/NumerologySummary";
import { NumerologyWordBreakdown } from "@/components/numerology/NumerologyWordBreakdown";
import { NUMEROLOGY_LAYOUT as L, NUMEROLOGY_SCREEN } from "@/lib/constants";
import { SETTINGS_LAYOUT } from "@/lib/constants/settings-layout";
import { sanitizeNumerologyInput } from "@/lib/numerology-input";
import { cn } from "@/lib/utils";

export function NumerologyAnalyzer() {
  const S = useI18nConstants(NUMEROLOGY_SCREEN);
  const n = useNumerology();
  const { displayName } = useActiveProfileDisplay();
  const chartDob = useChartDateOfBirth();

  const myName = sanitizeNumerologyInput(displayName ?? "").value.trim();
  const quickFills = [
    ...(myName
      ? [{ label: S.useChartName, value: myName, kind: "name" as const }]
      : []),
    ...(chartDob
      ? [{ label: S.useChartDob, value: chartDob, kind: "dobNumber" as const }]
      : []),
  ];

  const errorMessage = n.error
    ? {
        validation: n.error.message ?? S.errorGeneric,
        premium: S.premiumTitle,
        rateLimit: S.errorRateLimit,
        unavailable: S.errorUnavailable,
        generic: S.errorGeneric,
      }[n.error.kind]
    : null;

  return (
    <main className={L.main}>
      <div className={L.intro}>
        <h1 className={SETTINGS_LAYOUT.pageTitle}>{S.headerTitle}</h1>
        <p className={SETTINGS_LAYOUT.pageSubtitle}>{S.heroSubtitle}</p>
      </div>

      <div className={L.sideCol}>
        <NumerologyInputCard
          draft={n.draft}
          kind={n.kind}
          onKindChange={n.changeKind}
          inFlight={n.isLoading}
          showCancel={n.showCancel}
          inputIssue={n.inputIssue}
          filterNotice={n.filterNotice}
          history={n.history}
          quickFills={quickFills}
          onDraftChange={n.changeDraft}
          onSubmit={n.submit}
          onClear={n.clear}
          onCancel={n.cancel}
          onFillValue={n.fillValue}
          onHistorySelect={n.selectHistory}
        />

        {errorMessage && !n.isLoading ? (
          <NumerologyStatusBanner
            variant="error"
            message={errorMessage}
            actionLabel={S.retryCta}
            onAction={n.submit}
          />
        ) : n.isDirty && !n.isLoading ? (
          <NumerologyStatusBanner
            variant="dirty"
            message={S.dirtyMessage}
            actionLabel={S.revertCta}
            onAction={n.revert}
          />
        ) : null}
      </div>

      <div
        aria-live="polite"
        aria-busy={n.isLoading}
        className={cn(
          L.results,
          n.isDirty && !n.isLoading && L.resultsDirty,
          n.isLoading && L.resultsLoading
        )}
      >
        {!n.data ? (
          <NumerologyEmptyState onSample={n.analyzeValue} disabled={n.isLoading} />
        ) : n.data.mode === "EMPTY" ? (
          <article className={L.emptyCard}>
            <h2 className={L.emptyTitle}>{S.noResultTitle}</h2>
            <p className={L.emptyDescription}>{S.noResultDescription}</p>
          </article>
        ) : (
          <>
            <NumerologySummary result={n.data} />
            <NumerologyWordBreakdown
              result={n.data}
              selected={n.selected}
              onSelect={n.setSelected}
            />
            <NumerologyReadings result={n.data} selected={n.selected} onSelect={n.setSelected} />
          </>
        )}
      </div>
    </main>
  );
}
