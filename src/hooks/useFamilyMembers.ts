"use client";

import { useCallback, useEffect, useState } from "react";
import {
  getActiveCustomerId,
  setActiveCustomerId,
  setActiveProfileMeta,
  switchActiveProfile,
} from "@/lib/active-profile";
import { FAMILY_MEMBERS_CHANGED_EVENT } from "@/lib/constants/family-ui";
import {
  createFamilyMember,
  deleteFamilyMember,
  fetchFamilyMembers,
  updateFamilyMember,
} from "@/lib/services/family";
import { useAppLoader } from "@/contexts/AppLoaderContext";
import { useI18nConstants } from "@/hooks/useT";
import { FAMILY_COPY } from "@/lib/constants/family-ui";
import { useAuthStore } from "@/store/auth.store";
import type { FamilyMember, FamilyMemberInput } from "@/types/family";

function notifyFamilyChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(FAMILY_MEMBERS_CHANGED_EVENT));
  }
}

export function useFamilyMembers() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const copy = useI18nConstants(FAMILY_COPY);
  const loader = useAppLoader();
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [activeCustomerId, setActiveId] = useState(0);
  const [loading, setLoading] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!isAuthenticated) {
      setMembers([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const rows = await fetchFamilyMembers();
      setMembers(rows);
      const current = getActiveCustomerId();
      const stillValid =
        current === 0 || rows.some((m) => m.customer_id === current);
      if (!stillValid) {
        setActiveCustomerId(0);
        setActiveProfileMeta(null);
        setActiveId(0);
      } else {
        setActiveId(current);
        if (current > 0) {
          const m = rows.find((row) => row.customer_id === current);
          if (m) {
            setActiveProfileMeta({
              customerId: current,
              relatedProfileId: m.id,
              displayName:
                m.display_name ||
                `${m.first_name} ${m.last_name}`.trim() ||
                m.first_name,
              firstName: m.first_name,
              lastName: m.last_name,
              preferredLocation: m.preferred_location,
            });
          }
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load family");
      setMembers([]);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    const onChange = () => {
      void refresh();
    };
    window.addEventListener(FAMILY_MEMBERS_CHANGED_EVENT, onChange);
    return () =>
      window.removeEventListener(FAMILY_MEMBERS_CHANGED_EVENT, onChange);
  }, [refresh]);

  const switchTo = useCallback(
    async (customerId: number, member?: FamilyMember | null) => {
      const current = getActiveCustomerId();
      const nextId = customerId > 0 ? customerId : 0;
      if (current === nextId) return;

      const displayName =
        nextId === 0
          ? copy.primary
          : member?.display_name ||
            `${member?.first_name ?? ""} ${member?.last_name ?? ""}`.trim() ||
            member?.first_name ||
            copy.family;
      const message = copy.switchingTo.replace("{name}", displayName);

      setSwitching(true);
      try {
        await switchActiveProfile({
          customerId: nextId,
          relatedProfileId: nextId === 0 ? 0 : member?.id ?? 0,
          displayName,
          firstName: nextId === 0 ? copy.primary : member?.first_name,
          lastName: nextId === 0 ? "" : member?.last_name,
          preferredLocation:
            nextId === 0 ? undefined : member?.preferred_location,
          onBeforeReload: () => loader.show(message),
        });
      } finally {
        // Reload normally unmounts; hide only if reload was blocked.
        setSwitching(false);
        loader.hide();
      }
    },
    [copy.family, copy.primary, copy.switchingTo, loader]
  );

  const selectPrimary = useCallback(() => {
    void switchTo(0, null);
  }, [switchTo]);

  const selectMember = useCallback(
    (customerId: number | null, member?: FamilyMember | null) => {
      if (!customerId || customerId <= 0) {
        void switchTo(0, null);
        return;
      }
      const row =
        member ?? members.find((m) => m.customer_id === customerId) ?? null;
      void switchTo(customerId, row);
    },
    [members, switchTo]
  );

  const addMember = useCallback(
    async (body: FamilyMemberInput) => {
      const created = await createFamilyMember(body);
      notifyFamilyChanged();
      await refresh();
      return created;
    },
    [refresh]
  );

  const editMember = useCallback(
    async (memberId: number, body: FamilyMemberInput) => {
      const updated = await updateFamilyMember(memberId, body);
      notifyFamilyChanged();
      await refresh();
      return updated;
    },
    [refresh]
  );

  const removeMember = useCallback(
    async (memberId: number) => {
      await deleteFamilyMember(memberId);
      notifyFamilyChanged();
      await refresh();
    },
    [refresh]
  );

  return {
    members,
    activeCustomerId,
    loading,
    switching,
    error,
    refresh,
    selectPrimary,
    selectMember,
    addMember,
    editMember,
    removeMember,
  };
}
