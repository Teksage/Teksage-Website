import { FAMILY_COPY } from "@/lib/constants/family-ui";
import { PROFILE_FORM_VALIDATION } from "@/lib/constants/profile-form-validation";
import type { FamilyMemberFieldErrors } from "@/lib/family-form-validation";

type ValidationCopy = {
  firstNameRequired: string;
  lastNameRequired: string;
  dateOfBirthRequired: string;
  timeOfBirthRequired: string;
  placeOfBirthRequired: string;
  preferredLocationRequired: string;
};

/** Maps English validation keys to localized field-error copy. */
export function translateFamilyMemberFieldErrors(
  raw: FamilyMemberFieldErrors,
  validation: ValidationCopy,
  selectRelationship: string
): FamilyMemberFieldErrors {
  const map: Record<string, string> = {
    [PROFILE_FORM_VALIDATION.firstNameRequired]: validation.firstNameRequired,
    [PROFILE_FORM_VALIDATION.lastNameRequired]: validation.lastNameRequired,
    [FAMILY_COPY.selectRelationship]: selectRelationship,
    [PROFILE_FORM_VALIDATION.dateOfBirthRequired]:
      validation.dateOfBirthRequired,
    [PROFILE_FORM_VALIDATION.timeOfBirthRequired]:
      validation.timeOfBirthRequired,
    [PROFILE_FORM_VALIDATION.placeOfBirthRequired]:
      validation.placeOfBirthRequired,
    [PROFILE_FORM_VALIDATION.preferredLocationRequired]:
      validation.preferredLocationRequired,
  };
  const next: FamilyMemberFieldErrors = {};
  for (const [key, value] of Object.entries(raw) as [
    keyof FamilyMemberFieldErrors,
    string,
  ][]) {
    next[key] = map[value] ?? value;
  }
  return next;
}
