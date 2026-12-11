import type { SubscriptionPlan } from "@/types/settings";

/** Mirrors Flutter `durationValue` + pluralized `durationUnit`. */
export function planDurationText(plan: SubscriptionPlan): string {
  const trimmed = plan.tenureCount.trim();
  const base = trimmed.length > 1 ? trimmed.replace(/s$/i, "") : trimmed;
  return plan.tenureValue === 1
    ? `${plan.tenureValue} ${base}`
    : `${plan.tenureValue} ${base}s`;
}

export function currentPlanTenureLine(
  tenureValue: number,
  tenureUnit: string,
  planWord: string
): string {
  // Catalog may store "month" or "months" (family ₹49 plan).
  const trimmed = tenureUnit.trim();
  const base = trimmed.length > 1 ? trimmed.replace(/s$/i, "") : trimmed;
  const unit = tenureValue === 1 ? base : `${base}s`;
  return `${tenureValue} ${unit} ${planWord}`;
}
