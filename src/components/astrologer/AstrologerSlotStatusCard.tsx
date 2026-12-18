"use client";

import Link from "next/link";
import { useAstrologerSlotSummary } from "@/hooks/useAstrologerSlotSummary";
import { useI18nConstants, useT } from "@/hooks/useT";
import { formatConsultationNextAvailable } from "@/lib/consultation-slot-availability";
import { bcp47FromAppLocale } from "@/lib/i18n/locale";
import {
  ASTRO_SLOT_STATUS_LAYOUT as L,
  ASTRO_SLOT_STATUS_UI,
} from "@/lib/constants/astrologer-slot-status";
import { ROUTES } from "@/lib/constants/routes";
import { cn } from "@/lib/utils";
import type { AstrologerSlotStatusCardProps } from "@/types/ui/astrologer-slot-status";

/** Today's availability on the astrologer dashboard — prompts to add slots when empty. */
export function AstrologerSlotStatusCard({ className }: AstrologerSlotStatusCardProps) {
  const copy = useI18nConstants(ASTRO_SLOT_STATUS_UI);
  const { locale } = useT();
  const { data, isLoading, error } = useAstrologerSlotSummary();

  if (isLoading) return <div className={cn(L.skeleton, className)} aria-hidden />;
  if (error || !data) return null;

  const open = data.today_open_slots;
  /** open: slots left today · upcoming: none today but future slots exist · empty: nothing scheduled. */
  const state = open > 0 ? "open" : data.next_available_at ? "upcoming" : "empty";
  const isEmpty = state === "empty";
  const nextLabel = data.next_available_at
    ? formatConsultationNextAvailable(data.next_available_at, bcp47FromAppLocale(locale))
    : "";

  const title =
    state === "open"
      ? open === 1
        ? copy.openTitleOne
        : copy.openTitle.replace("{count}", String(open))
      : state === "upcoming"
        ? copy.upcomingTitle
        : copy.emptyTitle;
  const hint =
    state === "open"
      ? copy.openHint
      : state === "upcoming"
        ? copy.upcomingHint.replace("{date}", nextLabel)
        : copy.emptyHint;
  const booked =
    data.today_booked_slots > 0
      ? ` · ${copy.bookedSuffix.replace("{booked}", String(data.today_booked_slots))}`
      : "";

  const tone = {
    open: { root: L.rootOpen, accent: L.accentOpen, tile: L.iconTileOpen, pip: L.pipOpen },
    upcoming: { root: L.rootUpcoming, accent: L.accentUpcoming, tile: L.iconTileUpcoming, pip: null },
    empty: { root: L.rootEmpty, accent: L.accentEmpty, tile: L.iconTileEmpty, pip: L.pipEmpty },
  }[state];

  return (
    <section className={cn(L.root, tone.root, className)} role={isEmpty ? "alert" : undefined}>
      <span className={cn(L.accent, tone.accent)} aria-hidden />
      <span className={cn(L.iconTile, tone.tile)} aria-hidden>
        {isEmpty ? <CalendarOffIcon className={L.icon} /> : <CalendarCheckIcon className={L.icon} />}
        {tone.pip ? (
          <span className={L.pip}>
            {isEmpty ? <span className={cn(L.pipPing, tone.pip)} /> : null}
            <span className={cn(L.pipDot, tone.pip)} />
          </span>
        ) : null}
      </span>
      <div className={L.body}>
        <p className={L.title}>
          {title}
          {state === "open" && booked ? <span className={L.booked}>{booked}</span> : null}
        </p>
        <p className={L.hint}>{hint}</p>
      </div>
      <Link
        href={ROUTES.astrologerAvailability}
        className={cn(L.cta, isEmpty ? L.ctaEmpty : L.ctaOpen)}
      >
        {isEmpty ? <PlusIcon className={L.ctaIcon} /> : null}
        {isEmpty ? copy.addSlotsCta : copy.manageCta}
      </Link>
    </section>
  );
}

type IconProps = { className?: string };

const iconBase = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function CalendarCheckIcon({ className }: IconProps) {
  return (
    <svg {...iconBase} className={className}>
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  );
}

function CalendarOffIcon({ className }: IconProps) {
  return (
    <svg {...iconBase} className={className}>
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m10 14 4 4M14 14l-4 4" />
    </svg>
  );
}

function PlusIcon({ className }: IconProps) {
  return (
    <svg {...iconBase} strokeWidth={2.5} className={className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
