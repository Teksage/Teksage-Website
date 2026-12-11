import { http } from "@/lib/services/http";
import { API_ENDPOINTS } from "@/lib/constants/api";

export type ReferralCoupon = {
  couponId: number;
  kind: "welcome" | "reward";
  type: string;
  percentage: number;
  capInr: number | null;
  endDate: string | null;
  /** reward: friend who joined; welcome: person who invited you. */
  friendName: string | null;
  /** Past rewards only: used (paid with it) or expired (date ran out). */
  state?: "used" | "expired";
  usedAt?: string | null;
};

export type ReferralFriend = {
  name: string;
  joinedAt: string | null;
  status: "rewarded" | "used" | "pending";
};

export type ReferralMe = {
  code: string;
  friends: ReferralFriend[];
  referredByName: string | null;
  sharePath: string;
  referredCount: number;
  rules: {
    rewardPct: number;
    rewardCapInr: number;
    welcomeCapInr: number;
    validityDays: number;
    monthlyCap: number;
  };
  coupons: ReferralCoupon[];
  pastCoupons: ReferralCoupon[];
};

type ReferralMeApi = {
  code: string;
  share_path: string;
  referred_count?: number;
  referred_by_name?: string | null;
  friends?: { name: string; joined_at: string | null; status: string }[];
  rules?: {
    reward_pct?: number;
    reward_cap_inr?: number;
    welcome_cap_inr?: number;
    validity_days?: number;
    monthly_cap?: number;
  };
  coupons?: {
    coupon_id: number;
    kind?: string;
    type: string;
    percentage: number;
    local_max_cap: number | null;
    end_date: string | null;
    friend_name?: string | null;
    state?: string;
    used_at?: string | null;
  }[];
  past_coupons?: ReferralMeApi["coupons"];
};

/** The account holder's TKS code, share link and active referral rewards. */
export async function fetchReferralMe(): Promise<ReferralMe> {
  const { data } = await http.get<ReferralMeApi>(API_ENDPOINTS.referralMe);
  return {
    code: data.code,
    sharePath: data.share_path,
    referredCount: Number(data.referred_count || 0),
    referredByName: data.referred_by_name ?? null,
    friends: (data.friends ?? []).map((f) => ({
      name: f.name,
      joinedAt: f.joined_at,
      status:
        f.status === "used" ? "used" : f.status === "pending" ? "pending" : "rewarded",
    })),
    rules: {
      rewardPct: Number(data.rules?.reward_pct ?? 20),
      rewardCapInr: Number(data.rules?.reward_cap_inr ?? 0),
      welcomeCapInr: Number(data.rules?.welcome_cap_inr ?? 0),
      validityDays: Number(data.rules?.validity_days ?? 30),
      monthlyCap: Number(data.rules?.monthly_cap ?? 0),
    },
    pastCoupons: (data.past_coupons ?? []).map((c) => ({
      couponId: c.coupon_id,
      kind: c.kind === "reward" ? "reward" : "welcome",
      type: c.type,
      percentage: Number(c.percentage || 0),
      capInr: c.local_max_cap != null ? Number(c.local_max_cap) : null,
      endDate: c.end_date,
      friendName: c.friend_name ?? null,
      state: c.state === "expired" ? "expired" : "used",
      usedAt: c.used_at ?? null,
    })),
    coupons: (data.coupons ?? []).map((c) => ({
      couponId: c.coupon_id,
      kind: c.kind === "reward" ? "reward" : "welcome",
      type: c.type,
      percentage: Number(c.percentage || 0),
      capInr: c.local_max_cap != null ? Number(c.local_max_cap) : null,
      endDate: c.end_date,
      friendName: c.friend_name ?? null,
    })),
  };
}
