"use client";

import { useI18nConstants, useT } from "@/hooks/useT";
import { bcp47FromAppLocale } from "@/lib/i18n/locale";
import {
  CONSULTATION_SLOT_BADGE,
  CONSULTATION_SLOT_BADGE_LAYOUT as L,
} from "@/lib/constants/consultation-listing";
import { formatConsultationNextAvailable } from "@/lib/consultation-slot-availability";
import { cn } from "@/lib/utils";
import type { ConsultationSlotBadgeProps } from "@/types/ui/consultation-home";

export function ConsultationSlotBadge({
  availability,
  todayOpenSlots,
  nextAvailableAt,
  className,
}: ConsultationSlotBadgeProps) {
  const copy = useI18nConstants(CONSULTATION_SLOT_BADGE);
  const { locale } = useT();
  if (availability === "unknown") return null;

  let label: string = copy.none;
  if (availability === "today") {
    const count = todayOpenSlots ?? 0;
    label =
      count === 1 ? copy.todayOne : copy.todayMany.replace("{count}", String(count));
  } else if (availability === "later" && nextAvailableAt) {
    label = copy.nextAvailable.replace(
      "{date}",
      formatConsultationNextAvailable(nextAvailableAt, bcp47FromAppLocale(locale))
    );
  }

  return (
    <p className={cn(L.base, L[availability], className)} title={label}>
      {availability === "today" ? (
        <span className={L.pulse} aria-hidden>
          <span className={L.pulsePing} />
          <span className={L.pulseDot} />
        </span>
      ) : availability === "later" ? (
        <ClockIcon className={L.icon} />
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

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg {...iconBase} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function CalendarOffIcon({ className }: { className?: string }) {
  return (
    <svg {...iconBase} className={className}>
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m10 14 4 4M14 14l-4 4" />
    </svg>
  );
}
