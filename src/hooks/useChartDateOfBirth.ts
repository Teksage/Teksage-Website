"use client";

import { useEffect, useState } from "react";
import { fetchProfile } from "@/lib/services/profile";
import { NUMEROLOGY_INPUT } from "@/lib/constants";
import { isoToDisplayDate } from "@/lib/numerology-input";

/**
 * Date of birth of the active chart (primary or family member — the backend resolves it
 * from `X-Active-Customer-Id`), as `dd/mm/yyyy`. `null` until loaded or when not set.
 */
export function useChartDateOfBirth(): string | null {
  const [dob, setDob] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchProfile()
      .then((profile) => {
        const raw = profile.dateOfBirth?.trim();
        if (cancelled || !raw) return;
        setDob(NUMEROLOGY_INPUT.isoDate.test(raw) ? isoToDisplayDate(raw) : raw);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  return dob;
}
