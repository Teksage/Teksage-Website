import type { RelatedRelationshipId } from "@/lib/constants/related-profiles";
import type { FamilyMemberFieldErrors } from "@/lib/family-form-validation";

export type FamilyAddMemberFieldLabels = {
  firstName: string;
  lastName: string;
  relationship: string;
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  currentLocation: string;
  birthCity: string;
  liveCity: string;
  relations: Record<RelatedRelationshipId, string>;
};

export type FamilyAddMemberFieldsProps = {
  firstName: string;
  lastName: string;
  relationship: string;
  dob: string;
  tob: string;
  pob: string;
  pobFull: string;
  location: string;
  locationFull: string;
  birthLocked: boolean;
  errors: FamilyMemberFieldErrors;
  labels: FamilyAddMemberFieldLabels;
  onFirstName: (value: string) => void;
  onLastName: (value: string) => void;
  onRelationship: (value: string) => void;
  onDob: (value: string) => void;
  onTob: (value: string) => void;
  onPob: (city: string, full: string) => void;
  onLocation: (city: string, full: string) => void;
  onBirthLockedTap: () => void;
};
