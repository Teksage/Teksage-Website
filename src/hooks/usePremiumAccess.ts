"use client";

import { useCallback, useEffect, useState } from "react";
import { useActiveCustomerId } from "@/hooks/useActiveCustomerId";
import { PREMIUM_ACCESS_CHANGED_EVENT } from "@/lib/premium-access-events";
import { fetchProfileSettings } from "@/lib/services/settings-profile";

type PremiumAccessState = {
  isPremium: boolean;
  primaryHasPremium: boolean;
  planStatus: string;
  loading: boolean;
};

const INITIAL: PremiumAccessState = {
  isPremium: false,
  primaryHasPremium: false,
  planStatus: "",
  loading: true,
};

/** Active-chip Premium + primary account Premium (family create gates). */
export function usePremiumAccess() {
  const activeCustomerId = useActiveCustomerId();
  const [state, setState] = useState<PremiumAccessState>(INITIAL);

  const reload = useCallback(async () => {
    try {
      const settings = await fetchProfileSettings();
      setState({
        isPremium: settings.isPremium,
        primaryHasPremium: settings.primaryHasPremium,
        planStatus: settings.subscription?.planStatus ?? "",
        loading: false,
      });
    } catch {
      setState((prev) => ({ ...prev, loading: false }));
    }
  }, [activeCustomerId]);

  useEffect(() => {
    void reload();
  }, [reload]);

  useEffect(() => {
    const onChange = () => {
      void reload();
    };
    window.addEventListener(PREMIUM_ACCESS_CHANGED_EVENT, onChange);
    return () =>
      window.removeEventListener(PREMIUM_ACCESS_CHANGED_EVENT, onChange);
  }, [reload]);

  const normalizedStatus = state.planStatus.trim().toLowerCase();
  const isExpired = normalizedStatus === "expired";
  const hasPremiumAccess = state.isPremium && !isExpired;
  const accountHasPremium = state.primaryHasPremium;

  return {
    ...state,
    isExpired,
    hasPremiumAccess,
    accountHasPremium,
    reload,
  };
}
