import { NUMEROLOGY_LAYOUT as L } from "@/lib/constants";
import type { NumerologyVerdictBadgeProps } from "@/types";
import { cn } from "@/lib/utils";

const VERDICT_CLASS = {
  AUSPICIOUS: L.badgeAuspicious,
  MIXED: L.badgeMixed,
  INAUSPICIOUS: L.badgeInauspicious,
} as const;

/** Verdict pill — label is already localized by the backend (`verdict_label`). */
export function NumerologyVerdictBadge({ verdict, label, className }: NumerologyVerdictBadgeProps) {
  if (!verdict || !label) return null;
  return <span className={cn(L.badge, VERDICT_CLASS[verdict], className)}>{label}</span>;
}
