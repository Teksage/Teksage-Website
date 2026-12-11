"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useI18nConstants } from "@/hooks/useT";
import {
  SETTINGS_SUBSCRIPTIONS_COPY,
  SETTINGS_SUBSCRIPTION_MONTHLY_INR,
} from "@/lib/constants/settings-subscriptions";
import {
  clearSubscriptionActivating,
  isSubscriptionActivatingRecent,
} from "@/lib/subscription-checkout-session";
import { isPremiumProfileActivated } from "@/lib/subscription-activation-wait";
import { isActiveAutoPaySubscription } from "@/lib/subscription-auto-pay";
import { fetchProfileSettings } from "@/lib/services/settings-profile";
import {
  applyFamilyMemberPlanPrices,
  cancelAutoPaySubscription,
  fetchPremiumPlans,
} from "@/lib/services/settings-subscription";
import type { SubscriptionPlan } from "@/types/settings";
import type { PartnerDiscountState } from "@/types/partner-referral";
import { fetchPartnerMyDiscount } from "@/lib/services/partner-discount-api";
import { friendWelcomePct } from "@/lib/partner-discount";

function planPrice(plan: SubscriptionPlan, currency: "INR" | "USD"): number {
  return currency === "INR" ? plan.localPlanPrice : plan.foreignPlanPrice;
}

function normalizeTenureUnit(unit: string | undefined | null): string {
  return (unit ?? "").trim().toLowerCase().replace(/s$/, "");
}

/**
 * True when `plan` is the plan the profile is already on: the same catalog id,
 * or the same length (e.g. a member on the ₹49 family 1-month plan must not be
 * offered the regular 1-month plan as an "upgrade").
 */
function isCurrentPlan(
  plan: SubscriptionPlan,
  currentPlanId: number | null,
  currentTenureValue: number | null,
  currentTenureUnit: string | null
): boolean {
  if (currentPlanId != null && plan.planId === currentPlanId) return true;
  if (currentTenureValue == null || !currentTenureUnit) return false;
  return (
    plan.tenureValue === currentTenureValue &&
    normalizeTenureUnit(plan.tenureCount) ===
      normalizeTenureUnit(currentTenureUnit)
  );
}

function planOriginalPrice(
  plan: SubscriptionPlan,
  currency: "INR" | "USD"
): number | null {
  if (currency !== "INR") return null;
  if (plan.tenureValue !== 1) return null;
  const current = Math.round(plan.localPlanPrice);
  // Family cheap 1m (₹49) — no primary MRP strike-through.
  if (current !== SETTINGS_SUBSCRIPTION_MONTHLY_INR.introPrice) return null;
  return SETTINGS_SUBSCRIPTION_MONTHLY_INR.originalPrice;
}

export function useSubscriptionPage(
  currency: "INR" | "USD",
  relatedProfileId: number | null = null
) {
  const SUB = useI18nConstants(SETTINGS_SUBSCRIPTIONS_COPY);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [currentPlanId, setCurrentPlanId] = useState<number | null>(null);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [tenureValue, setTenureValue] = useState(1);
  const [tenureUnit, setTenureUnit] = useState("");
  const [daysLeft, setDaysLeft] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPremium, setIsPremium] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAutoPayActive, setIsAutoPayActive] = useState(false);
  const [nextBillingDate, setNextBillingDate] = useState<string | undefined>();
  const [activatingPremium, setActivatingPremium] = useState(false);
  const [discount, setDiscount] = useState<PartnerDiscountState | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchPartnerMyDiscount()
      .then((d) => {
        if (!cancelled) setDiscount(d);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  /** Friend-referral first-month price (e.g. ₹99 → ₹49) for display only. */
  const welcomePrice = useCallback(
    (p: SubscriptionPlan): number | null => {
      const base = planPrice(p, currency);
      const pct = friendWelcomePct(
        discount,
        p.planId,
        base,
        currency,
        relatedProfileId
      );
      if (pct <= 0) return null;
      return Math.max(0, Math.round(base * (1 - pct / 100)));
    },
    [discount, currency, relatedProfileId]
  );

  const loadSettings = useCallback(async () => {
    const [settingsResult, catalogResult] = await Promise.allSettled([
      fetchProfileSettings(),
      fetchPremiumPlans(),
    ]);
    if (settingsResult.status !== "fulfilled") {
      throw settingsResult.reason instanceof Error
        ? settingsResult.reason
        : new Error("profile_settings_failed");
    }
    const settings = settingsResult.value;
    const catalog =
      catalogResult.status === "fulfilled" ? catalogResult.value : [];
    if (catalogResult.status !== "fulfilled" && catalog.length === 0) {
      throw catalogResult.reason instanceof Error
        ? catalogResult.reason
        : new Error("catalog_failed");
    }
    setIsPremium(settings.isPremium);
    setCurrentPlanId(settings.subscription?.planId ?? null);
    setIsAutoPayActive(isActiveAutoPaySubscription(settings.subscription));
    setNextBillingDate(settings.subscription?.nextBillingDate);
    const pd = settings.planDetails;
    setTenureValue(pd?.tenureValue ?? 1);
    setTenureUnit(pd?.tenureCount ?? "");
    const price =
      currency === "INR"
        ? (pd?.localPlanPrice ?? 0)
        : (pd?.foreignPlanPrice ?? 0);
    setCurrentPrice(price);
    if (settings.subscription?.subscriptionEndDate) {
      const end = new Date(settings.subscription.subscriptionEndDate);
      const start = settings.subscription.subscriptionStartDate
        ? new Date(settings.subscription.subscriptionStartDate)
        : new Date();
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const endDay = new Date(end);
      endDay.setHours(0, 0, 0, 0);
      const startDay = new Date(start);
      startDay.setHours(0, 0, 0, 0);
      const total = Math.max(
        1,
        (endDay.getTime() - startDay.getTime()) / 86400000
      );
      const elapsed = Math.min(
        total,
        Math.max(0, (today.getTime() - startDay.getTime()) / 86400000)
      );
      const remaining = Math.max(
        0,
        (endDay.getTime() - today.getTime()) / 86400000
      );
      setDaysLeft(Math.ceil(remaining));
      setProgress(Math.max(0, Math.min(1, 1 - elapsed / total)));
    }
    let pricedCatalog = catalog;
    if (relatedProfileId && relatedProfileId > 0) {
      pricedCatalog = await applyFamilyMemberPlanPrices(
        catalog,
        currency,
        relatedProfileId
      );
    }
    const sorted = [...pricedCatalog].sort(
      (a, b) => planPrice(a, currency) - planPrice(b, currency)
    );
    setPlans(sorted);
    const list =
      settings.isPremium && settings.subscription?.planId != null
        ? sorted.filter(
            (p) =>
              !isCurrentPlan(
                p,
                settings.subscription?.planId ?? null,
                pd?.tenureValue ?? null,
                pd?.tenureCount ?? null
              )
          )
        : sorted;
    const higher = list.filter((p) => planPrice(p, currency) > price);
    const pickFrom = higher.length > 0 ? higher : list;
    if (pickFrom.length > 0) {
      const mid = pickFrom[Math.floor(pickFrom.length / 2)];
      setSelectedId(mid?.planId ?? pickFrom[0].planId);
    }
    return settings;
  }, [currency, relatedProfileId]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setError(null);
        const settings = await loadSettings();
        if (isPremiumProfileActivated(settings)) {
          clearSubscriptionActivating();
          setActivatingPremium(false);
        } else if (isSubscriptionActivatingRecent()) {
          setActivatingPremium(true);
        }
      } catch {
        if (!cancelled) setError(SUB.loadFailed);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [loadSettings, SUB.loadFailed]);

  useEffect(() => {
    if (!activatingPremium || isPremium) return;
    const timer = window.setInterval(() => {
      void loadSettings().then((settings) => {
        if (isPremiumProfileActivated(settings)) {
          clearSubscriptionActivating();
          setActivatingPremium(false);
        }
      });
    }, 2000);
    return () => window.clearInterval(timer);
  }, [activatingPremium, isPremium, loadSettings]);

  const cancelAutoPay = useCallback(async (reason: string) => {
    const result = await cancelAutoPaySubscription(reason);
    await loadSettings();
    return result.accessTill;
  }, [loadSettings]);

  const sortedPlans = useMemo(
    () =>
      [...plans].sort(
        (a, b) => planPrice(a, currency) - planPrice(b, currency)
      ),
    [plans, currency]
  );

  const pickerPlans = useMemo(() => {
    if (!isPremium || currentPlanId == null) return sortedPlans;
    return sortedPlans.filter(
      (p) => !isCurrentPlan(p, currentPlanId, tenureValue, tenureUnit)
    );
  }, [sortedPlans, isPremium, currentPlanId, tenureValue, tenureUnit]);

  const hasUpgradePath = useMemo(
    () => pickerPlans.some((p) => planPrice(p, currency) > currentPrice),
    [pickerPlans, currentPrice, currency]
  );

  const recommendedId = useMemo(() => {
    if (pickerPlans.length === 0) return null;
    if (!isPremium) {
      const mid = pickerPlans[Math.floor(pickerPlans.length / 2)];
      return mid?.planId ?? pickerPlans[0]?.planId ?? null;
    }
    if (!hasUpgradePath) return null;
    const mid = pickerPlans[Math.floor(pickerPlans.length / 2)];
    return mid?.planId ?? null;
  }, [pickerPlans, hasUpgradePath, isPremium]);

  const selectedPlan = pickerPlans.find((p) => p.planId === selectedId);

  const showUpgradeBtn = isPremium
    ? hasUpgradePath &&
      selectedPlan != null &&
      planPrice(selectedPlan, currency) > currentPrice
    : selectedPlan != null;

  return {
    SUB,
    isPremium,
    currentPrice,
    tenureValue,
    tenureUnit,
    daysLeft,
    progress,
    pickerPlans,
    recommendedId,
    selectedId,
    setSelectedId,
    selectedPlan,
    showUpgradeBtn,
    loading,
    error,
    planPrice: (p: SubscriptionPlan) => welcomePrice(p) ?? planPrice(p, currency),
    planOriginalPrice: (p: SubscriptionPlan) =>
      welcomePrice(p) != null
        ? planPrice(p, currency)
        : planOriginalPrice(p, currency),
    isAutoPayActive,
    nextBillingDate,
    cancelAutoPay,
    reload: loadSettings,
    activatingPremium,
  };
}
