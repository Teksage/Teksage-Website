import { HOME_LAYOUT } from "@/lib/constants/home-layout";
import { TYPO } from "@/lib/constants/typography";

/** Yearly / life prediction premium gate — mirrors mobile `handlePredictionAccess`. */

export const PREDICTION_PREMIUM_GATE = {
  title: "Premium Feature",
  expiredTitle: "Plan Expired",
  badge: "PREMIUM",
  cardTitle: "Unlock Premium",
  description: "Yearly insights & life predictions",
  benefits: [
    "Yearly Predictions",
    "Life Predictions",
    "Personalized Panchang",
  ],
  upgradeCta: "View Plans",
} as const;

export const PREDICTION_PREMIUM_GATE_UI = {
  root: "flex min-h-dvh flex-col overflow-y-auto bg-[color-mix(in_srgb,var(--color-home-screen-mint)_42%,white)]",
  body: `flex flex-1 items-center justify-center px-5 py-6 sm:px-8 ${HOME_LAYOUT.bottomNavClearance}`,
  card: "w-full max-w-md overflow-hidden rounded-3xl border border-[color-mix(in_srgb,var(--color-brand-primary)_18%,transparent)] bg-white px-6 py-6 text-center shadow-[0_12px_32px_rgb(16_177_0_/_0.12)] sm:px-8 sm:py-8",
  badge: `${TYPO.sizeXs} ${TYPO.weightBold} mx-auto inline-flex items-center gap-1.5 rounded-full bg-[var(--color-brand-primary)] px-2.5 py-1 tracking-[0.04em] text-white`,
  badgeIcon: "size-3.5 brightness-0 invert",
  iconWrap:
    "mx-auto mt-5 flex size-16 items-center justify-center rounded-2xl bg-[var(--color-home-screen-mint)]",
  crownSize: 44,
  title: `${TYPO.h2} mt-4 text-[var(--color-brand-black)]`,
  description: `${TYPO.sizeSm} ${TYPO.leadingRelaxed} mt-2 text-black/55`,
  benefits: "mt-5 flex flex-col gap-2.5 text-left",
  benefitRow: "flex items-center gap-2.5",
  benefitCheck:
    "flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-primary)] text-white",
  benefitCheckIcon: "size-3.5",
  benefitText: `${TYPO.sizeSm} ${TYPO.weightMedium} text-[var(--color-brand-black)]`,
  cta: `mt-6 inline-flex h-12 w-full items-center justify-center rounded-full !bg-[var(--color-brand-primary)] px-8 !text-white shadow-[0_6px_16px_rgb(16_177_0_/_0.28)] hover:brightness-105 ${TYPO.bodySemibold}`,
} as const;
