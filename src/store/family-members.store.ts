import { create } from "zustand";
import {
  getActiveCustomerId,
  setActiveCustomerId,
  setActiveProfileMeta,
} from "@/lib/active-profile";
import { fetchFamilyMembers } from "@/lib/services/family";
import type { FamilyMember } from "@/types/family";
import type { FamilyMembersStore } from "@/types/family-members-store";

let inflight: Promise<void> | null = null;

function syncActiveMeta(rows: FamilyMember[]): void {
  const current = getActiveCustomerId();
  const stillValid =
    current === 0 || rows.some((m) => m.customer_id === current);
  if (!stillValid) {
    setActiveCustomerId(0);
    setActiveProfileMeta(null);
    return;
  }
  if (current <= 0) return;
  const member = rows.find((row) => row.customer_id === current);
  if (!member) return;
  setActiveProfileMeta({
    customerId: current,
    relatedProfileId: member.id,
    displayName:
      member.display_name ||
      `${member.first_name} ${member.last_name}`.trim() ||
      member.first_name,
    firstName: member.first_name,
    lastName: member.last_name,
    preferredLocation: member.preferred_location,
  });
}

/** Shared family list so header chips update as soon as a member is saved. */
export const useFamilyMembersStore = create<FamilyMembersStore>((set, get) => ({
  members: [],
  loading: false,
  error: null,
  clear: () => set({ members: [], loading: false, error: null }),
  upsertMember: (member) =>
    set((state) => {
      const without = state.members.filter((row) => row.id !== member.id);
      return { members: [...without, member], loading: false };
    }),
  removeMemberLocal: (memberId) =>
    set((state) => ({
      members: state.members.filter((row) => row.id !== memberId),
    })),
  refresh: async (authenticated) => {
    if (!authenticated) {
      get().clear();
      return;
    }
    if (inflight) return inflight;
    const showSpinner = get().members.length === 0;
    if (showSpinner) set({ loading: true, error: null });
    else set({ error: null });
    inflight = (async () => {
      try {
        const rows = await fetchFamilyMembers();
        syncActiveMeta(rows);
        set({ members: rows, loading: false, error: null });
      } catch (e) {
        set({
          error: e instanceof Error ? e.message : "Failed to load family",
          loading: false,
        });
      } finally {
        inflight = null;
      }
    })();
    return inflight;
  },
}));
