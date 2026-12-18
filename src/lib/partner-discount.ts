import type { PartnerDiscountState } from "@/types/partner-referral";
import { PARTNER_REFERRAL_UI } from "@/lib/constants/partner-referral";

/** Backend yearly plan that receives partner yearly %. */
export const PARTNER_YEARLY_PLAN_ID = 3 as const;

/** Active consultation partner % for checkout auto-apply. */
export function partnerConsultPct(
  discount?: PartnerDiscountState | null
): number {
  if (discount?.codeActive === false) return 0;
  if (!discount?.showConsultationRow) return 0;
  return Math.max(0, Number(discount.consultPct) || 0);
}

/**
 * Consultation % actually applied for this fee: friend rewards are capped in
 * rupees (and 30-minute sessions only), partner % is not.
 */
export function partnerConsultPctForFee(
  discount: PartnerDiscountState | null | undefined,
  fee: number,
  currency: string,
  durationMinutes?: number
): number {
  const pct = partnerConsultPct(discount);
  if (pct <= 0 || discount?.source !== "friend") return pct;
  if (
    durationMinutes != null &&
    Number.isFinite(durationMinutes) &&
    durationMinutes !== 30
  )
    return 0;
  const cap = currency === "INR" ? discount.consultCapInr ?? 0 : 0;
  if (cap > 0 && fee > 0) return Math.min(pct, (cap / fee) * 100);
  return pct;
}

/** Friend welcome: % off the monthly plan that makes the first month cheaper. */
export function friendWelcomePct(
  discount: PartnerDiscountState | null | undefined,
  planId: number,
  planPrice: number,
  currency: string,
  relatedProfileId?: number | null
): number {
  if (!discount || discount.welcomeStatus !== "active") return 0;
  if (currency !== "INR" || (relatedProfileId ?? 0) > 0) return 0;
  if (discount.welcomePlanId == null || discount.welcomePlanId !== planId) return 0;
  const cap = discount.welcomeCapInr ?? 0;
  if (cap <= 0 || planPrice <= 0) return 0;
  return Math.min(100, (cap / planPrice) * 100);
}

/** Active yearly (plan 3) partner % for checkout auto-apply. */
export function partnerYearlyPct(
  discount?: PartnerDiscountState | null,
  planId?: number
): number {
  if (planId !== PARTNER_YEARLY_PLAN_ID) return 0;
  if (discount?.codeActive === false) return 0;
  if (!discount?.showSubscriptionRow) return 0;
  return Math.max(0, Number(discount.yearlyPct) || 0);
}

export const PARTNER_CHECKOUT_CODE = PARTNER_REFERRAL_UI.checkoutCodeLabel;
