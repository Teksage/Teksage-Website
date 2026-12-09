import type { FamilyMember } from "@/types/family";
import type { ReactNode } from "react";

export type FamilyProfileChipsProps = {
  className?: string;
};

export type FamilyInviteEmailFieldProps = {
  useAccountEmail: boolean;
  inviteEmail: string;
  accountEmail: string;
  onUseAccountEmail: () => void;
  onUseOtherEmail: () => void;
  onInviteEmailChange: (value: string) => void;
};

export type FamilyMemberListProps = {
  members: FamilyMember[];
  onRemove?: (memberId: number) => void;
  emptySlot?: ReactNode;
};

export type FamilyMemberCardProps = {
  member: FamilyMember;
  onEdit: (member: FamilyMember) => void;
  onRemove: (memberId: number) => void;
};

export type FamilyAddMemberFormProps = {
  onCancel: () => void;
  onSaved: () => void;
  member?: FamilyMember | null;
};
