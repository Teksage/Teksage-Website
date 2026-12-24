import type { FormEvent, ReactNode } from "react";
import type {
  NumerologyDateIssue,
  NumerologyHistoryItem,
  NumerologyInputKind,
  NumerologyResult,
  NumerologyVerdict,
  NumerologyWordSelection,
} from "@/types/numerology";

export interface NumerologyInputCardProps {
  className?: string;
  draft: string;
  kind: NumerologyInputKind;
  inputIssue: NumerologyDateIssue | null;
  inFlight: boolean;
  showCancel: boolean;
  filterNotice: boolean;
  history: NumerologyHistoryItem[];
  /** Quick fills only put the value in the box; the user presses Analyze. */
  quickFills: { label: string; value: string; kind: NumerologyInputKind }[];
  onKindChange: (kind: NumerologyInputKind) => void;
  onDraftChange: (value: string) => void;
  onSubmit: (event?: FormEvent) => void;
  onClear: () => void;
  onCancel: () => void;
  onFillValue: (value: string, kind: NumerologyInputKind) => void;
  onHistorySelect: (item: NumerologyHistoryItem) => void;
}

export interface NumerologyDatePickerProps {
  label: string;
  disabled: boolean;
  /** Called with the chosen date as `dd/mm/yyyy`. */
  onPick: (displayDate: string) => void;
}

export interface NumerologyStatusBannerProps {
  className?: string;
  variant: "dirty" | "error";
  message: string;
  actionLabel: string;
  onAction: () => void;
}

export interface NumerologyEmptyStateProps {
  className?: string;
  onSample: (value: string, kind: NumerologyInputKind) => void;
  disabled: boolean;
}

export interface NumerologyVerdictBadgeProps {
  className?: string;
  verdict: NumerologyVerdict | null;
  label: string | null;
}

export interface NumerologySummaryProps {
  className?: string;
  result: NumerologyResult;
}

export interface NumerologyIconProps {
  className?: string;
  children?: ReactNode;
}

export interface NumerologyHeroCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  sub?: string | null;
  verdict?: NumerologyVerdict | null;
  verdictLabel?: string | null;
}

export interface NumerologyReadingItem {
  title: string;
  body: string | null;
  verdict?: NumerologyVerdict | null;
  verdictLabel?: string | null;
}

export interface NumerologyResultSectionProps {
  className?: string;
  result: NumerologyResult;
  selected: NumerologyWordSelection;
  onSelect: (selection: NumerologyWordSelection) => void;
}
