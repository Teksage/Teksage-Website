"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useAppLanguage } from "@/contexts/AppLanguageProvider";
import { useI18nConstants } from "@/hooks/useT";
import { useActiveCustomerId } from "@/hooks/useActiveCustomerId";
import { usePremiumAccess } from "@/hooks/usePremiumAccess";
import { isClientLoggedIn } from "@/lib/auth-session";
import { DOWNLOAD_FILENAMES, PANCHANG_SCREEN } from "@/lib/constants";
import { useAuthStore } from "@/store/auth.store";
import { toIsoDate } from "@/lib/panchang-calendar";
import {
  fetchPanchang,
  fetchPanchangSharePdf,
} from "@/lib/services/panchang";
import { APP_SNACKBAR_MESSAGES } from "@/lib/constants/app-snackbar";
import {
  showErrorAppSnackBar,
  showSuccessAppSnackBar,
} from "@/lib/app-snackbar";
import type { PanchangPayload } from "@/types";

export function usePanchang() {
  const P = useI18nConstants(PANCHANG_SCREEN);
  const { version: languageVersion } = useAppLanguage();
  const { user } = useAuthStore();
  const activeCustomerId = useActiveCustomerId();
  const {
    hasPremiumAccess,
    loading: premiumLoading,
  } = usePremiumAccess();
  const isPremium = hasPremiumAccess;

  const [authReady, setAuthReady] = useState(false);
  useEffect(() => {
    const persist = useAuthStore.persist;
    if (!persist?.hasHydrated || !persist?.onFinishHydration) {
      setAuthReady(true);
      return;
    }
    if (persist.hasHydrated()) {
      setAuthReady(true);
      return;
    }
    return persist.onFinishHydration(() => setAuthReady(true));
  }, []);

  const isAuthenticated = authReady && isClientLoggedIn();
  /** Hydrating auth / Premium after profile switch — show loader, not login. */
  const isBootstrapping = !authReady || (isAuthenticated && premiumLoading);
  const mayFetch =
    authReady && isAuthenticated && !premiumLoading && isPremium;

  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const selectedIso = useMemo(() => toIsoDate(selectedDate), [selectedDate]);

  const [data, setData] = useState<PanchangPayload | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    if (!mayFetch) return;
    setIsLoading(true);
    setError(null);
    fetchPanchang(selectedIso)
      .then(setData)
      .catch((e: Error) => {
        setError(e.message || P.loadErrorFallback);
      })
      .finally(() => setIsLoading(false));
  }, [P.loadErrorFallback, mayFetch, selectedIso, activeCustomerId]);

  useEffect(() => {
    if (!mayFetch) {
      setData(null);
      setError(null);
      setIsLoading(false);
      return;
    }
    // Set loading synchronously so the page never paints an empty frame
    // between Premium resolve and the fetch starting (profile switch).
    setIsLoading(true);
    setError(null);
    void load();
  }, [mayFetch, load, languageVersion, activeCustomerId]);

  async function sharePdf(): Promise<void> {
    if (!data?.panchangId) return;
    try {
      const blob = await fetchPanchangSharePdf(data.panchangId);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = DOWNLOAD_FILENAMES.panchangPdf;
      a.click();
      URL.revokeObjectURL(url);
      showSuccessAppSnackBar(APP_SNACKBAR_MESSAGES.downloadSuccess);
    } catch {
      showErrorAppSnackBar(P.sharePdfError);
    }
  }

  return {
    user,
    isAuthenticated,
    isPremium,
    isBootstrapping,
    data,
    isLoading,
    error,
    selectedDate,
    setSelectedDate,
    reload: load,
    sharePdf,
  };
}
