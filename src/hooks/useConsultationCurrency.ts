"use client";

import { useMemo } from "react";
import {
  getActiveCustomerId,
  getActiveProfileMeta,
} from "@/lib/active-profile";
import {
  consultationCurrencyForLocation,
  type ConsultationCurrency,
} from "@/lib/consultation-currency";
import { useAuthStore } from "@/store/auth.store";

/**
 * INR vs USD for checkout / subscription.
 * Active family chip uses that member's preferred_location first;
 * Primary uses account preferred location / dial / timezone.
 */
export function useConsultationCurrency(): ConsultationCurrency {
  const preferredLocation = useAuthStore((s) => s.user?.preferredLocation);
  const placeOfBirth = useAuthStore((s) => s.user?.placeOfBirth);
  const countryCode = useAuthStore((s) => s.user?.countryCode);
  const profileTimezone = useAuthStore((s) => s.user?.timezone);

  return useMemo(() => {
    const activeId = getActiveCustomerId();
    const meta = activeId > 0 ? getActiveProfileMeta() : null;
    const memberLoc = meta?.preferredLocation?.trim();
    const loc =
      (activeId > 0 && memberLoc
        ? memberLoc
        : preferredLocation?.trim() || placeOfBirth?.trim()) || "";
    const browserTimezone =
      typeof window !== "undefined"
        ? Intl.DateTimeFormat().resolvedOptions().timeZone
        : undefined;
    return consultationCurrencyForLocation(loc, {
      // Members have no phone — dial code only applies for Primary.
      countryCode: activeId > 0 ? null : countryCode,
      timezone: profileTimezone,
      browserTimezone,
    });
  }, [preferredLocation, placeOfBirth, countryCode, profileTimezone]);
}
