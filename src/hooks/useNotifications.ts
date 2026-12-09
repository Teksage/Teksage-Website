"use client";

import { useCallback, useEffect, useState } from "react";
import { useAppLanguage } from "@/contexts/AppLanguageProvider";
import { isClientLoggedIn } from "@/lib/auth-session";
import {
  clearAllNotifications,
  fetchAppNotifications,
  fetchConsultationNotificationEvents,
  markNotificationsRead,
} from "@/lib/services/notifications";
import { fetchMyAskRequests } from "@/lib/services/ask-astrologer";
import { useAuthStore } from "@/store/auth.store";
import { isAstrologerHomeSession } from "@/lib/utils";
import type {
  AppNotification,
  AskAstrologerNotificationItem,
  ConsultationNotificationEvent,
  NotificationTab,
} from "@/types/notifications";

export function useNotifications(initialTab: NotificationTab = "general") {
  const { version: languageVersion } = useAppLanguage();
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = isClientLoggedIn();
  const isAstrologer = isAstrologerHomeSession(user ?? undefined);

  const [tab, setTab] = useState<NotificationTab>(initialTab);
  const [general, setGeneral] = useState<AppNotification[]>([]);
  const [consultation, setConsultation] = useState<ConsultationNotificationEvent[]>([]);
  const [askRequests, setAskRequests] = useState<AskAstrologerNotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const load = useCallback(async () => {
    if (!isAuthenticated || !user?.id) return;
    setLoading(true);
    setError(null);
    try {
      // Load tabs independently — one failing feed must not blank the others.
      const [generalResult, consultationResult, askResult] =
        await Promise.allSettled([
          fetchAppNotifications(),
          fetchConsultationNotificationEvents(user.id, isAstrologer),
          isAstrologer ? Promise.resolve([]) : fetchMyAskRequests(),
        ]);

      const generalRows =
        generalResult.status === "fulfilled" ? generalResult.value : [];
      const consultationRows =
        consultationResult.status === "fulfilled"
          ? consultationResult.value
          : [];
      const askRows =
        askResult.status === "fulfilled" ? askResult.value : [];

      setGeneral(generalRows);
      setConsultation(consultationRows);
      setAskRequests(
        askRows
          .filter((r) => r.status !== "pending_payment" && r.status !== "cancelled")
          .map((r) => ({
            id: r.id,
            status: r.status,
            user_question: r.user_question,
            answer_text: r.answer_text,
            answer_voice_url: r.answer_voice_url,
            answer_voice_duration_sec: r.answer_voice_duration_sec,
            answered_at: r.answered_at,
            paid_at: r.paid_at,
            created_at: r.created_at,
            answered_by_astrologer_name: r.answered_by_astrologer_name ?? null,
            answered_by_astrologer_profile_path: r.answered_by_astrologer_profile_path ?? null,
            answer_ready_acknowledged: r.answer_ready_acknowledged ?? false,
          }))
      );

      if (
        generalResult.status === "rejected" &&
        consultationResult.status === "rejected" &&
        askResult.status === "rejected"
      ) {
        setError("loadFailed");
      }
    } catch {
      setError("loadFailed");
    } finally {
      setLoading(false);
    }
  }, [isAstrologer, isAuthenticated, user?.id]);

  useEffect(() => {
    void load();
  }, [load, languageVersion]);

  const markRead = useCallback(async (id: string) => {
    const numericId = Number(id);
    if (!Number.isFinite(numericId)) return;
    await markNotificationsRead([numericId]);
    setGeneral((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  }, []);

  const clearAll = useCallback(async () => {
    setActionLoading(true);
    try {
      await clearAllNotifications();
      setGeneral([]);
      await load();
    } finally {
      setActionLoading(false);
    }
  }, [load]);

  return {
    tab,
    setTab,
    general,
    consultation,
    askRequests,
    loading,
    error,
    actionLoading,
    isAstrologer,
    isAuthenticated,
    markRead,
    clearAll,
    reload: load,
  };
}
