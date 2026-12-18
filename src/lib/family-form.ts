import type { FamilyMember, FamilyMemberInput } from "@/types/family";

export function toTimeInput(value: string | null | undefined): string {
  if (!value) return "";
  return value.length >= 5 ? value.slice(0, 5) : value;
}

export function isFamilyBirthLocked(member: FamilyMember | null | undefined): boolean {
  return (member?.birth_edit_count ?? 0) >= 1;
}

export function buildFamilyMemberPayload(input: {
  firstName: string;
  lastName: string;
  relationship: string;
  dob: string;
  tob: string;
  birthPlace: string;
  currentPlace: string;
}): FamilyMemberInput {
  const tob = input.tob;
  return {
    first_name: input.firstName.trim(),
    last_name: input.lastName.trim(),
    relationship: input.relationship,
    date_of_birth: input.dob,
    time_of_birth: tob.length === 5 ? `${tob}:00` : tob,
    place_of_birth: input.birthPlace,
    preferred_location: input.currentPlace,
  };
}
