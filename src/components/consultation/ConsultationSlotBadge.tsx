"use client";

import { useI18nConstants } from "@/hooks/useT";
import {
  CONSULTATION_SLOT_BADGE,
  CONSULTATION_SLOT_BADGE_LAYOUT as L,
} from "@/lib/constants/consultation-listing";
import { cn } from "@/lib/utils";
import type { ConsultationSlotBadgeProps } from "@/types/ui/consultation-home";

export function ConsultationSlotBadge({
  availability,
  todayOpenSlots,
  className,
}: ConsultationSlotBadgeProps) {
  const copy = useI18nConstants(CONSULTATION_SLOT_BADGE);
  if (availability === "unknown") return null;

  let label: string = copy.none;
  if (availability === "today") {
    const count = todayOpenSlots ?? 0;
    label =
      count === 1 ? copy.todayOne : copy.todayMany.replace("{count}", String(count));
  }

  return (
    <p className={cn(L.base, L[availability], className)} title={label}>
      {availability === "today" ? (
        <span className={L.pulse} aria-hidden>
          <span className={L.pulsePing} />
          <span className={L.pulseDot} />
        </span>
      ) : (
        <CalendarOffIcon className={L.icon} />
      )}
      <span className={L.label}>{label}</span>
    </p>
  );
}

const iconBase = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function CalendarOffIcon({ className }: { className?: string }) {
  return (
    <svg {...iconBase} className={className}>
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m10 14 4 4M14 14l-4 4" />
    </svg>
  );
}
