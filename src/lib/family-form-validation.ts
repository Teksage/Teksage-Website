import { FAMILY_COPY } from "@/lib/constants/family-ui";
import { PROFILE_FORM_VALIDATION } from "@/lib/constants/profile-form-validation";

export type FamilyMemberFieldErrors = {
  firstName?: string;
  lastName?: string;
  relationship?: string;
  dob?: string;
  tob?: string;
  placeOfBirth?: string;
  currentLocation?: string;
};

/** English message keys for each empty required family-member field. */
export function familyMemberFieldErrors(input: {
  firstName: string;
  lastName: string;
  relationship: string;
  dob: string;
  tob: string;
  birthPlace: string;
  currentPlace: string;
}): FamilyMemberFieldErrors {
  const errors: FamilyMemberFieldErrors = {};
  if (!input.firstName.trim()) {
    errors.firstName = PROFILE_FORM_VALIDATION.firstNameRequired;
  }
  if (!input.lastName.trim()) {
    errors.lastName = PROFILE_FORM_VALIDATION.lastNameRequired;
  }
  if (!input.relationship.trim()) {
    errors.relationship = FAMILY_COPY.selectRelationship;
  }
  if (!input.dob.trim()) {
    errors.dob = PROFILE_FORM_VALIDATION.dateOfBirthRequired;
  }
  if (!input.tob.trim()) {
    errors.tob = PROFILE_FORM_VALIDATION.timeOfBirthRequired;
  }
  if (!input.birthPlace.trim()) {
    errors.placeOfBirth = PROFILE_FORM_VALIDATION.placeOfBirthRequired;
  }
  if (!input.currentPlace.trim()) {
    errors.currentLocation = PROFILE_FORM_VALIDATION.preferredLocationRequired;
  }
  return errors;
}

export function hasFamilyMemberFieldErrors(
  errors: FamilyMemberFieldErrors
): boolean {
  return Object.keys(errors).length > 0;
}
