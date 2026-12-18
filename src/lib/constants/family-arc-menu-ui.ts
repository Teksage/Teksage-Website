import { TYPO } from "@/lib/constants/typography";

/** Mobile bottom-nav semi-circle profile switcher (mirrors Flutter arc menu). */
export const FAMILY_ARC_MENU_UI = {
  shell: "pointer-events-none relative z-[60] lg:hidden",
  backdrop: "pointer-events-auto fixed inset-0 z-[60] bg-black/25",
  menuWrap:
    "pointer-events-auto absolute bottom-[calc(100%+0.4rem)] left-1/2 z-[61] w-[20rem] -translate-x-1/2",
  /** Flutter: diameter 320, height radius+18 = 178. */
  disk: "relative mx-auto h-[11.125rem] w-[20rem] overflow-visible",
  diskBg:
    "absolute inset-x-0 bottom-0 h-[10.5rem] rounded-t-full border border-b-0 border-[color-mix(in_srgb,var(--color-brand-primary)_18%,transparent)] bg-[linear-gradient(180deg,white_0%,color-mix(in_srgb,var(--color-home-screen-mint)_55%,white)_100%)] shadow-[0_-8px_28px_rgb(0_0_0_/_0.14)]",
  title: `${TYPO.sizeXs} ${TYPO.weightSemibold} absolute left-0 right-0 top-[1.125rem] z-[1] text-center text-black/45`,
  tip: "absolute bottom-[-0.35rem] left-1/2 size-0 -translate-x-1/2 border-x-[0.45rem] border-t-[0.55rem] border-x-transparent border-t-[color-mix(in_srgb,var(--color-home-screen-mint)_55%,white)]",
  /** Flutter bubble is 60px wide; absolute top-left, no centering transform. */
  bubble:
    "absolute flex w-[3.75rem] flex-col items-center gap-1 no-underline",
  avatar: `${TYPO.sizeNav} ${TYPO.weightBold} relative flex size-12 items-center justify-center rounded-full border-[1.5px] border-black/10 bg-white text-[var(--color-brand-black)] shadow-[0_4px_12px_rgb(0_0_0_/_0.12)] no-underline`,
  avatarActive:
    "border-[2.5px] border-[var(--color-brand-primary)] bg-[linear-gradient(135deg,#2BD11A_0%,var(--color-brand-primary)_100%)] text-white shadow-[0_4px_14px_rgb(16_177_0_/_0.3)]",
  check:
    "absolute -bottom-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full border-[1.5px] border-[var(--color-brand-primary)] bg-white text-[10px] leading-none text-[var(--color-brand-primary)]",
  badge: `${TYPO.sizeMicro} ${TYPO.weightSemibold} absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-brand-error)] px-1 text-white`,
  label: `${TYPO.sizeXs} ${TYPO.weightSemibold} max-w-full truncate text-center leading-tight text-black/75 no-underline decoration-transparent [text-decoration-line:none]`,
  labelActive: "text-[var(--color-brand-primary)] no-underline",
  centerBtn:
    "relative z-[1] flex -translate-y-1 flex-col items-center justify-end no-underline",
  centerOrb: `${TYPO.sizeSm} ${TYPO.weightBold} flex size-14 items-center justify-center rounded-full border-[3px] border-white bg-[var(--color-brand-primary)] text-white shadow-[0_6px_16px_rgb(16_177_0_/_0.35)] transition-transform active:scale-95 no-underline`,
  centerOrbSpin: "animate-[spin_0.55s_ease-out]",
  centerLabel: `${TYPO.sizeXs} ${TYPO.weightSemibold} mt-1 max-w-[4.5rem] truncate text-center text-[var(--color-brand-primary)] no-underline decoration-transparent`,
  centerGap: "w-16 shrink-0",
} as const;

/**
 * Polar layout matching Flutter `family_profile_arc_menu.dart`:
 * diameter 320, orbit = radius - 62, start ≈158°, sweep ≈137°.
 */
export const FAMILY_ARC_LAYOUT = {
  diameterPx: 320,
  radiusPx: 160,
  /** Chip orbit inset from rim (Flutter: radius - 62). */
  orbitPx: 98,
  startDeg: 158.4,
  sweepDeg: 136.8,
  /** Flutter Positioned: left = cx - 30, top = cy - 34. */
  bubbleOffsetXPx: 30,
  bubbleOffsetYPx: 34,
} as const;
