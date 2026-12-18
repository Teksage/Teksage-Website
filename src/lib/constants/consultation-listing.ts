import { DAILY_PREDICTION_ASSETS } from "@/lib/constants/assets";
import { TYPO } from "@/lib/constants/typography";

const flutterSvg = (file: string) => `/flutter-assets/svg/${file}` as const;
const flutterImage = (file: string) => `/flutter-assets/images/${file}` as const;

export const CONSULTATION_LISTING_SCREEN = {
  appBarTitle: "Astrologer Consultation",
  bookNow: "Book Now",
  matchSuffix: "Match",
  perSession: "/ 30 min",
} as const;

export const CONSULTATION_SLOT_BADGE = {
  todayOne: "1 slot available today",
  todayMany: "{count} slots available today",
  nextAvailable: "Next available: {date}",
  none: "No slots available",
} as const;

export const CONSULTATION_SLOT_BADGE_LAYOUT = {
  /** Compact status pill — sits in the card's top-right corner. */
  base: `${TYPO.sizeXs} ${TYPO.weightBold} inline-flex max-w-[11rem] shrink-0 items-center gap-1 whitespace-nowrap rounded-full py-1 pl-1.5 pr-2.5 ring-1 ring-inset`,
  label: "truncate",
  icon: "size-3.5 shrink-0",
  pulse: "relative flex size-2 shrink-0",
  pulsePing: "absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60",
  pulseDot: "relative inline-flex size-2 rounded-full bg-current",
  today:
    "bg-[color-mix(in_srgb,var(--color-brand-primary)_10%,white)] text-[var(--color-brand-primary)] ring-[var(--color-brand-primary)]/20",
  later: "bg-sky-50 text-sky-700 ring-sky-200/80",
  none: "bg-black/[0.03] text-black/45 ring-black/[0.06]",
} as const;

export const CONSULTATION_LISTING_ASSETS = {
  appBarBack: DAILY_PREDICTION_ASSETS.appBarBack,
  chipClose: flutterSvg("closeAstroUser.svg"),
  dummyAvatar: flutterImage("dummyImage.png"),
} as const;

export const CONSULTATION_LISTING_LAYOUT = {
  page: "min-h-dvh bg-white",
  header: "sticky top-0 z-40 border-none bg-[var(--color-consult-user-bg)] [&_h1]:text-white",
  hero: "bg-[var(--color-consult-user-bg)] px-5 pb-6 pt-1",
  heroBorder: "border-t border-white/20",
  heroTitle: "mt-5 whitespace-pre-line text-2xl font-semibold leading-tight text-white",
  chipRow: "scrollbar-hidden mt-4 flex gap-2.5 overflow-x-auto pb-1",
  chip:
    "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--color-consult-filter-chip)] py-1.5 pl-3 pr-2 text-sm font-semibold text-white",
  carousel: "scrollbar-hidden -mx-1 mt-5 flex gap-2.5 overflow-x-auto pb-2 pl-1",
  dots: "mt-2 flex justify-center gap-2",
  dot: "size-2.5 rounded-full bg-white/30",
  dotActive: "bg-white",
  body: "px-5 pb-10 pt-6",
  otherTitle: "text-center text-base font-semibold text-[var(--color-brand-black)]/60",
  grid: "mt-5 grid grid-cols-2 gap-x-5 gap-y-2.5 xl:grid-cols-3",
} as const;

export const CONSULTATION_ASTRO_CARD = {
  top:
    "flex w-[158px] shrink-0 flex-col justify-between rounded-2xl border border-[var(--color-brand-black)]/12 bg-white px-3.5 py-3",
  grid:
    "flex flex-col justify-between rounded-2xl border border-[var(--color-brand-black)]/12 bg-white px-3.5 py-3",
  matchRow: "flex items-center gap-1",
  matchBar: "h-1 w-[50px] overflow-hidden rounded-full bg-[var(--color-consult-match-track)]",
  matchFill: "h-full rounded-full bg-[var(--color-brand-primary)]",
  matchText: "text-xs font-semibold text-[var(--color-brand-primary)]",
  avatarWrap:
    "mx-auto flex size-[60px] items-center justify-center overflow-hidden rounded-full bg-[var(--color-consult-user-bg)]",
  name: "text-center text-base font-semibold text-[var(--color-brand-black)]",
  langs: "text-center text-xs font-semibold leading-snug text-[var(--color-brand-black)]/50",
  priceRow: "flex items-baseline justify-center gap-0.5",
  priceMain: "text-xl font-semibold text-[var(--color-consult-user-text)]",
  priceUnit: "text-lg font-semibold text-[var(--color-consult-user-text)]",
  priceSuffix: "text-sm font-semibold text-[var(--color-brand-black)]/30",
  bookBtn:
    "w-full rounded-full bg-[var(--color-consult-user-text)] py-1.5 text-center text-sm font-semibold text-white",
} as const;
