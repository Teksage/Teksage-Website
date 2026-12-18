import { TYPO } from "@/lib/constants/typography";

export const ASTRO_SLOT_STATUS_UI = {
  openTitle: "You have {count} open slots today",
  openTitleOne: "You have 1 open slot today",
  bookedSuffix: "{booked} booked",
  openHint: "Customers can book these slots now.",
  emptyTitle: "You have no slots today",
  upcomingTitle: "No open slots left today",
  upcomingHint: "Your next slot: {date}",
  emptyHint: "Add availability so customers can consult you.",
  addSlotsCta: "Add slots",
  manageCta: "Manage",
} as const;

export const ASTRO_SLOT_STATUS_LAYOUT = {
  root: "relative flex items-center gap-3.5 overflow-hidden rounded-2xl border bg-white py-3.5 pl-5 pr-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_-8px_rgba(0,0,0,0.08)] sm:gap-4 sm:pr-4",
  rootOpen: "border-[var(--color-brand-primary)]/20",
  rootEmpty: "border-amber-200/80",
  rootUpcoming: "border-sky-200/80",
  accentUpcoming: "bg-sky-400",
  iconTileUpcoming: "bg-sky-50 text-sky-600 ring-1 ring-sky-200/70",
  /** Coloured accent strip on the left edge. */
  accent: "absolute inset-y-0 left-0 w-1",
  accentOpen: "bg-[var(--color-brand-primary)]",
  accentEmpty: "bg-amber-400",
  iconTile: "relative flex size-11 shrink-0 items-center justify-center rounded-xl",
  iconTileOpen:
    "bg-[color-mix(in_srgb,var(--color-brand-primary)_12%,white)] text-[var(--color-brand-primary)]",
  iconTileEmpty: "bg-amber-50 text-amber-600 ring-1 ring-amber-200/70",
  icon: "size-5",
  /** Small status pip on the icon tile corner. */
  pip: "absolute -right-0.5 -top-0.5 flex size-3",
  pipPing: "absolute inline-flex size-full animate-ping rounded-full opacity-60",
  pipDot: "relative inline-flex size-3 rounded-full border-2 border-white",
  pipOpen: "bg-[var(--color-brand-primary)]",
  pipEmpty: "bg-amber-500",
  body: "min-w-0 flex-1",
  title: `${TYPO.sizeBodySm} ${TYPO.weightBold} ${TYPO.leadingSnug} text-[var(--color-brand-black)]`,
  booked: `${TYPO.weightMedium} text-black/45`,
  hint: `${TYPO.sizeSm} ${TYPO.weightMedium} mt-0.5 text-black/55`,
  cta: `${TYPO.sizeSm} ${TYPO.weightExtrabold} inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 transition-all hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]`,
  ctaOpen:
    "border border-[var(--color-brand-primary)]/40 bg-white text-[var(--color-brand-primary)] hover:bg-[color-mix(in_srgb,var(--color-brand-primary)_6%,white)]",
  ctaEmpty:
    "bg-[var(--color-brand-primary)] text-white shadow-[0_4px_12px_-4px_var(--color-brand-primary)] hover:opacity-95",
  ctaIcon: "size-4",
  skeleton: "h-[4.5rem] animate-pulse rounded-2xl bg-black/[0.04]",
} as const;
