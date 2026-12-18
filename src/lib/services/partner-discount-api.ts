import { http } from "@/lib/services/http";
import { API_ENDPOINTS } from "@/lib/constants/api";
import type { PartnerDiscountState } from "@/types/partner-referral";

type PartnerDiscountApi = {
  has_discount?: boolean;
  consult_pct?: number;
  yearly_pct?: number;
  consult_status?: string;
  yearly_status?: string;
  expires_at?: string | null;
  days_left?: number;
  show_subscription_row?: boolean;
  show_consultation_row?: boolean;
  code?: string | null;
  code_active?: boolean;
  message?: string | null;
  source?: string | null;
  consult_cap_inr?: number | null;
  welcome_status?: string | null;
  welcome_cap_inr?: number | null;
  welcome_plan_id?: number | null;
};

/** API → client shape (profile `partner_discount` and `/my-discount`). */
export function mapPartnerDiscount(data: PartnerDiscountApi): PartnerDiscountState {
  return {
    hasDiscount: Boolean(data.has_discount),
    consultPct: Number(data.consult_pct || 0),
    yearlyPct: Number(data.yearly_pct || 0),
    consultStatus: data.consult_status || "na",
    yearlyStatus: data.yearly_status || "na",
    expiresAt: data.expires_at || undefined,
    daysLeft: Number(data.days_left || 0),
    showSubscriptionRow: Boolean(data.show_subscription_row),
    showConsultationRow: Boolean(data.show_consultation_row),
    code: data.code || undefined,
    codeActive:
      data.code_active === undefined ? true : Boolean(data.code_active),
    message: data.message || undefined,
    source: data.source || undefined,
    consultCapInr: data.consult_cap_inr ? Number(data.consult_cap_inr) : undefined,
    welcomeStatus: data.welcome_status || "na",
    welcomeCapInr: data.welcome_cap_inr ? Number(data.welcome_cap_inr) : undefined,
    welcomePlanId: data.welcome_plan_id ? Number(data.welcome_plan_id) : undefined,
  };
}

export type { PartnerDiscountApi };

/** Live partner discount (respects admin active/inactive immediately). */
export async function fetchPartnerMyDiscount(): Promise<PartnerDiscountState | null> {
  const { data } = await http.get<PartnerDiscountApi>(
    API_ENDPOINTS.partnerMyDiscount
  );
  if (!data) return null;
  return mapPartnerDiscount(data);
}
