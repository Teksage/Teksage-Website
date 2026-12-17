"use client";

import { useEffect, useMemo, useState } from "react";
import {
  getActiveCustomerId,
  getActiveRelatedProfileId,
} from "@/lib/active-profile";
import { fetchFamilyMembers } from "@/lib/services/family";
import {
  applyFamilyMemberPlanPrices,
  fetchPremiumPlans,
} from "@/lib/services/settings-subscription";
import type { SubscriptionPlan } from "@/types/settings";
import type { SubscribePromptPlansState } from "@/types/ui/subscribe-prompt-plans";

function sortPlans(plans: SubscriptionPlan[], currency: "INR" | "USD") {
  const price = (p: SubscriptionPlan) =>
    currency === "INR" ? p.localPlanPrice : p.foreignPlanPrice;
  return [...plans].sort((a, b) => price(a) - price(b));
}

async function resolveRelatedProfileId(): Promise<number | null> {
  const fromMeta = getActiveRelatedProfileId();
  if (fromMeta) return fromMeta;
  const customerId = getActiveCustomerId();
  if (customerId <= 0) return null;
  try {
    const members = await fetchFamilyMembers();
    const row = members.find((m) => m.customer_id === customerId);
    return row?.id && row.id > 0 ? row.id : null;
  } catch {
    return null;
  }
}

/** Catalog plans with family ₹49/$2 applied for the active member chip. */
export function useSubscribePromptPlans(
  open: boolean,
  currency: "INR" | "USD"
): SubscribePromptPlansState {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [relatedProfileId, setRelatedProfileId] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    void (async () => {
      setLoading(true);
      try {
        const relatedId = await resolveRelatedProfileId();
        const list = await fetchPremiumPlans();
        const priced =
          relatedId && relatedId > 0
            ? await applyFamilyMemberPlanPrices(list, currency, relatedId)
            : list;
        if (cancelled) return;
        const sorted = sortPlans(priced, currency);
        setRelatedProfileId(relatedId);
        setPlans(sorted);
        const mid = sorted.length > 1 ? 1 : 0;
        setSelectedId(sorted[mid]?.planId ?? null);
      } catch {
        if (!cancelled) {
          setPlans([]);
          setRelatedProfileId(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, currency]);

  const recommendedId = useMemo(() => {
    if (plans.length < 2) return plans[0]?.planId ?? null;
    return plans[1]?.planId ?? null;
  }, [plans]);

  return {
    plans,
    loading,
    selectedId,
    setSelectedId,
    recommendedId,
    relatedProfileId,
  };
}
