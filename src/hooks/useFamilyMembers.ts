"use client";

import { useCallback, useEffect, useState } from "react";
import { switchActiveProfile } from "@/lib/active-profile";
import {
  FAMILY_COPY,
  FAMILY_MEMBERS_CHANGED_EVENT,
} from "@/lib/constants/family-ui";
import {
  createFamilyMember,
  deleteFamilyMember,
  updateFamilyMember,
} from "@/lib/services/family";
import { useActiveCustomerId } from "@/hooks/useActiveCustomerId";
import { useAppLoader } from "@/contexts/AppLoaderContext";
import { useI18nConstants } from "@/hooks/useT";
import { useAuthStore } from "@/store/auth.store";
import { useFamilyMembersStore } from "@/store/family-members.store";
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
  const members = useFamilyMembersStore((s) => s.members);
  const loading = useFamilyMembersStore((s) => s.loading);
  const error = useFamilyMembersStore((s) => s.error);
  const refreshStore = useFamilyMembersStore((s) => s.refresh);
  const upsertMember = useFamilyMembersStore((s) => s.upsertMember);
  const removeMemberLocal = useFamilyMembersStore((s) => s.removeMemberLocal);
  const activeCustomerId = useActiveCustomerId();
  const [switching, setSwitching] = useState(false);

  const refresh = useCallback(async () => {
    await refreshStore(isAuthenticated);
  }, [isAuthenticated, refreshStore]);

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
      const current = activeCustomerId;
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
        setSwitching(false);
        loader.hide();
      }
    },
    [activeCustomerId, copy.family, copy.primary, copy.switchingTo, loader]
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
      if (created?.id) upsertMember(created);
      notifyFamilyChanged();
      await refresh();
      return created;
    },
    [refresh, upsertMember]
  );

  const editMember = useCallback(
    async (memberId: number, body: FamilyMemberInput) => {
      const updated = await updateFamilyMember(memberId, body);
      if (updated?.id) upsertMember(updated);
      notifyFamilyChanged();
      await refresh();
      return updated;
    },
    [refresh, upsertMember]
  );

  const removeMember = useCallback(
    async (memberId: number) => {
      await deleteFamilyMember(memberId);
      removeMemberLocal(memberId);
      notifyFamilyChanged();
      await refresh();
    },
    [refresh, removeMemberLocal]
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
