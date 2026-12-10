import { http } from "@/lib/services/http";
import { API_ENDPOINTS } from "@/lib/constants/api";
import { selectDisplayPremiumPlans } from "@/lib/subscription-plans";
import type {
  RazorpayAutoPayInitPayload,
  RazorpayAutoPaySuccessPayload,
  RazorpayOrderPayload,
  SubscriptionCouponResult,
  SubscriptionPlan,
} from "@/types/settings";

function parsePlanServices(raw: unknown): number[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((v) => Number(v)).filter((n) => Number.isFinite(n) && n > 0);
}

function parsePlan(raw: Record<string, unknown>): SubscriptionPlan | null {
  const planId = Number(raw.plan_id);
  if (!Number.isFinite(planId)) return null;
  return {
    planId,
    planName: String(raw.plan_name ?? "Plan"),
    localPlanPrice: Number(raw.local_plan_price ?? 0),
    foreignPlanPrice: Number(raw.foreign_plan_price ?? 0),
    localTotalAmount: Number(raw.local_total_amount ?? 0),
    foreignTotalAmount: Number(raw.foreign_total_amount ?? 0),
    cgstAmount: Number(raw.cgst ?? 0),
    sgstAmount: Number(raw.sgst ?? 0),
    cgstPercentage: Number(raw.cgst_percentage ?? 0),
    sgstPercentage: Number(raw.sgst_percentage ?? 0),
    planType: String(raw.plan_type ?? ""),
    tenureValue: Number(raw.tenure_value ?? 0),
    tenureCount: String(raw.tenure_count ?? ""),
    osType: String(raw.os_type ?? ""),
    planServices: parsePlanServices(raw.plan_services),
  };
}

/** Uses public list API (tax-enriched). Single-plan GET is admin-only and omits GST. */
export async function fetchPremiumPlanById(
  planId: number
): Promise<SubscriptionPlan | null> {
  const plans = await fetchPremiumPlans();
  return plans.find((p) => p.planId === planId) ?? null;
}

function parseCatalogPlans(data: unknown): SubscriptionPlan[] {
  if (!Array.isArray(data)) return [];
  return data
    .map((row) => parsePlan(row as Record<string, unknown>))
    .filter((p): p is SubscriptionPlan => p != null);
}

export async function fetchPremiumPlans(): Promise<SubscriptionPlan[]> {
  const { data } = await http.get<Record<string, unknown>[]>(
    API_ENDPOINTS.serviceCatalogs
  );
  return selectDisplayPremiumPlans(parseCatalogPlans(data));
}

type PlanQuote = {
  base: number;
  cgst?: number;
  sgst?: number;
  total?: number;
  plan_id?: number | null;
  currency?: string;
};

/** Server quote — family 1m becomes cheap $2/₹49 when primary Premium is active. */
export async function fetchPlanQuote(body: {
  planId: number;
  currency: "INR" | "USD";
  relatedProfileId?: number | null;
}): Promise<PlanQuote> {
  const { data } = await http.post<PlanQuote>(API_ENDPOINTS.pricingQuote, {
    kind: "plan",
    item_id: body.planId,
    currency: body.currency,
    related_profile_id: body.relatedProfileId ?? null,
  });
  return data;
}

function isOneMonthPlan(plan: SubscriptionPlan): boolean {
  return (
    plan.tenureValue === 1 &&
    plan.tenureCount.toLowerCase().startsWith("month")
  );
}

/** Patch 1-month card prices for family chips using server quote. */
export async function applyFamilyMemberPlanPrices(
  plans: SubscriptionPlan[],
  currency: "INR" | "USD",
  relatedProfileId: number
): Promise<SubscriptionPlan[]> {
  const monthly = plans.filter(isOneMonthPlan);
  if (monthly.length === 0) return plans;
  const quoted = await Promise.all(
    monthly.map(async (plan) => {
      try {
        const q = await fetchPlanQuote({
          planId: plan.planId,
          currency,
          relatedProfileId,
        });
        const base = Number(q.base);
        if (!Number.isFinite(base) || base <= 0) return plan;
        // Use the server quote as-is: GST is on the member price and the
        // total includes it (e.g. 49 + 4.41 + 4.41 = 57.82). Never keep the
        // catalog plan's GST amounts, which were worked out on the full price.
        const cgst = Number(q.cgst ?? 0) || 0;
        const sgst = Number(q.sgst ?? 0) || 0;
        const quotedTotal = Number(q.total);
        const total = Number.isFinite(quotedTotal) && quotedTotal > 0
          ? quotedTotal
          : base + cgst + sgst;
        return currency === "INR"
          ? {
              ...plan,
              localPlanPrice: base,
              localTotalAmount: total,
              cgstAmount: cgst,
              sgstAmount: sgst,
            }
          : {
              ...plan,
              foreignPlanPrice: base,
              foreignTotalAmount: total,
            };
      } catch {
        return plan;
      }
    })
  );
  const byId = new Map(quoted.map((p) => [p.planId, p]));
  return plans.map((p) => byId.get(p.planId) ?? p);
}

export async function applySubscriptionCoupon(body: {
  coupon_name: string;
  plan_id: number;
  currency: string;
  amount: number;
}): Promise<SubscriptionCouponResult> {
  const { data } = await http.post<SubscriptionCouponResult>(
    API_ENDPOINTS.paymentApplyCoupon,
    {
      coupon_name: body.coupon_name,
      plan_id: body.plan_id,
      currency: body.currency,
      type: "subscription",
      amount: body.amount,
    }
  );
  return data;
}

export async function initiateSubscriptionPayment(body: {
  planId: number;
  paymentAmount: number;
  currency: string;
  couponId?: string | null;
  relatedProfileId?: number | null;
}): Promise<RazorpayOrderPayload> {
  const { data } = await http.post<{ data?: RazorpayOrderPayload }>(
    API_ENDPOINTS.paymentSubscribe,
    {
      plan_id: body.planId,
      payment_amount: body.paymentAmount,
      currency: body.currency,
      coupon_id: body.couponId ?? null,
      related_profile_id: body.relatedProfileId ?? null,
    }
  );
  if (!data?.data?.id) throw new Error("Could not start subscription payment");
  return data.data;
}

export async function verifySubscriptionPayment(body: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}): Promise<{ status?: string; message?: string }> {
  const { data } = await http.post<{ status?: string; message?: string }>(
    API_ENDPOINTS.paymentVerify,
    body
  );
  return data ?? {};
}

/** `POST /api/payment/subscribe-auto` — Razorpay recurring subscription. */
export async function initiateAutoPaySubscription(body: {
  planId: number;
  currency: string;
  relatedProfileId?: number | null;
}): Promise<RazorpayAutoPayInitPayload> {
  const { data } = await http.post<{
    subscription_id?: string;
    key?: string;
  }>(API_ENDPOINTS.paymentSubscribeAuto, {
    plan_id: body.planId,
    currency: body.currency,
    related_profile_id: body.relatedProfileId ?? null,
  });
  if (!data?.subscription_id || !data?.key) {
    throw new Error("Could not start auto-renew subscription");
  }
  return { subscriptionId: data.subscription_id, key: data.key };
}

export async function verifyAutoPayPayment(
  body: RazorpayAutoPaySuccessPayload
): Promise<{ status?: string; message?: string }> {
  const { data } = await http.post<{ status?: string; message?: string }>(
    API_ENDPOINTS.paymentVerifyAutoPay,
    {
      razorpay_payment_id: body.razorpay_payment_id,
      razorpay_subscription_id: body.razorpay_subscription_id,
      razorpay_signature: body.razorpay_signature,
    }
  );
  return data ?? {};
}

export async function cancelAutoPaySubscription(reason: string): Promise<{
  status?: string;
  message?: string;
  accessTill?: string;
}> {
  const { data } = await http.post<{
    status?: string;
    message?: string;
    access_till?: string;
  }>(API_ENDPOINTS.paymentCancelAutoPay, { reason });
  return {
    status: data?.status,
    message: data?.message,
    accessTill: data?.access_till,
  };
}
