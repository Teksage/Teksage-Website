import type { FamilyMember } from "@/types/family";

export type FamilyMembersStore = {
  members: FamilyMember[];
  loading: boolean;
  error: string | null;
  refresh: (authenticated: boolean) => Promise<void>;
  upsertMember: (member: FamilyMember) => void;
  removeMemberLocal: (memberId: number) => void;
  clear: () => void;
};
