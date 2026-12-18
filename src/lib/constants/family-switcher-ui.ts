import { TYPO } from "@/lib/constants/typography";

/** Compact header profile switcher — aligned with ProfileQuickMenu polish. */
export const FAMILY_SWITCHER_UI = {
  root: "relative shrink-0",
  trigger: `${TYPO.sizeSm} ${TYPO.weightMedium} inline-flex max-w-[10.5rem] items-center gap-2 rounded-full border border-black/[0.08] bg-white py-1 pl-1 pr-2.5 text-[var(--color-brand-black)] shadow-[0_1px_2px_rgb(0_0_0_/_0.04)] transition-[border-color,box-shadow,background-color] hover:border-black/[0.14] hover:shadow-[0_2px_8px_rgb(0_0_0_/_0.06)]`,
  triggerOpen:
    "border-[var(--color-brand-primary)]/35 shadow-[0_2px_10px_rgb(16_177_0_/_0.12)]",
  triggerAvatar: `${TYPO.sizeNav} ${TYPO.weightBold} flex size-7 shrink-0 items-center justify-center rounded-full bg-black/[0.06] text-[var(--color-brand-black)] ring-2 ring-white`,
  triggerAvatarFamily:
    "bg-[var(--color-brand-primary)] text-white shadow-[0_1px_4px_rgb(16_177_0_/_0.28)]",
  triggerLabel: "min-w-0 truncate tracking-tight",
  triggerChevron:
    "size-3.5 shrink-0 text-black/35 transition-transform duration-200",
  triggerChevronOpen: "rotate-180 text-black/55",
  panel:
    "absolute right-0 top-full z-50 mt-2 w-[17rem] overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_16px_40px_rgba(15,23,42,0.14)]",
  header: "flex items-center gap-3 border-b border-black/[0.06] px-4 py-3.5",
  headerAvatar: `${TYPO.sizeSm} ${TYPO.weightBold} flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-primary)] text-white`,
  headerAvatarPrimary: "bg-black/[0.08] text-[var(--color-brand-black)]",
  headerText: "min-w-0 flex-1",
  headerName: `${TYPO.sizeSm} ${TYPO.weightBold} truncate leading-tight text-[var(--color-brand-black)]`,
  headerHint: `${TYPO.sizeXs} mt-0.5 truncate text-black/40`,
  list: "flex flex-col gap-0.5 px-2 py-2",
  option:
    "group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-black/[0.03]",
  optionActive: "bg-[color-mix(in_srgb,var(--color-home-screen-mint)_42%,white)]",
  optionAvatar: `${TYPO.sizeNav} ${TYPO.weightBold} flex size-9 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-[var(--color-brand-black)]`,
  optionAvatarActive: "bg-[var(--color-brand-primary)] text-white",
  optionBody: "flex min-w-0 flex-1 flex-col gap-0.5",
  optionText: `${TYPO.sizeSm} ${TYPO.weightSemibold} block truncate leading-none text-[var(--color-brand-black)]`,
  optionMeta: `${TYPO.sizeXs} block truncate leading-none text-black/45`,
  optionBadge: `${TYPO.sizeMicro} ${TYPO.weightSemibold} inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-brand-error)] px-1.5 text-white`,
  optionCheck: "size-4 shrink-0 text-[var(--color-brand-primary)]",
  footer: "border-t border-black/[0.06] px-4 py-3",
  footerLink: `${TYPO.sizeSm} ${TYPO.weightSemibold} text-[var(--color-brand-primary)] transition-opacity hover:opacity-80 hover:underline hover:underline-offset-2`,
} as const;
