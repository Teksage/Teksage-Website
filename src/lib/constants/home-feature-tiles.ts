import { TYPO } from "./typography";

const tile =
  "relative isolate flex h-34 w-full min-w-0 flex-col overflow-hidden rounded-3xl border p-3.5 transition-transform duration-200 group-hover:-translate-y-0.5";
const arrow = "inline-flex size-7 shrink-0 items-center justify-center rounded-full";

/** Event Planner + Numerology half-width home tiles — mirrors Flutter `HomeFeatureTile`. */
export const HOME_FEATURE_TILE_UI = {
  row: "grid grid-cols-2 gap-3",
  link: "group block min-w-0",
  shell: {
    light: `${tile} border-[var(--color-muhurtha-banner-top)] bg-[linear-gradient(135deg,var(--color-muhurtha-banner-top)_0%,var(--color-muhurtha-banner-bottom)_100%)] shadow-[0_6px_14px_color-mix(in_srgb,var(--color-brand-primary)_12%,transparent)]`,
    dark: `${tile} border-[var(--color-numerology-ink)] bg-[linear-gradient(135deg,var(--color-brand-primary)_0%,var(--color-numerology-ink)_100%)] shadow-[0_6px_14px_color-mix(in_srgb,var(--color-numerology-ink)_35%,transparent)]`,
  },
  topRow: "relative z-10 flex items-start justify-between",
  iconBox: "inline-flex size-10 items-center justify-center rounded-2xl bg-white",
  arrow: {
    light: `${arrow} bg-black/5 text-[var(--color-brand-primary)]`,
    dark: `${arrow} bg-white/20 text-white`,
  },
  arrowSvg: "size-4",
  copy: "relative z-10 mt-auto flex min-w-0 flex-col gap-0.5",
  title: {
    light: `truncate ${TYPO.labelSemibold} font-bold text-neutral-900`,
    dark: `truncate ${TYPO.labelSemibold} font-bold text-white`,
  },
  subtitle: {
    light: `line-clamp-2 ${TYPO.caption} leading-snug text-neutral-500`,
    dark: `line-clamp-2 ${TYPO.caption} leading-snug text-white/85`,
  },
  ringTop: "pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-white/12",
  ringBottom: "pointer-events-none absolute -bottom-12 -right-4 size-24 rounded-full bg-white/8",
  numberBadge: `${TYPO.homeTileBadge} text-[var(--color-numerology-ink)]`,
  calendarIcon: "size-6 sm:size-6",
} as const;

export const HOME_FEATURE_TILE = {
  numerologyBadge: "123",
} as const;
