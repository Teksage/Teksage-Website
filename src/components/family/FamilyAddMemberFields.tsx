"use client";

import { Input } from "@/components/ui/input";
import { ProfileLocationField } from "@/components/settings/ProfileLocationField";
import { FamilyBirthLockedTap } from "@/components/family/FamilyBirthLockedTap";
import { FamilyRequiredLabel } from "@/components/family/FamilyRequiredLabel";
import { FAMILY_FORM_UI } from "@/lib/constants/family-ui";
import { MARATHON_CHECKOUT } from "@/lib/constants/marathon-checkout";
import { PROFILE_FIELD_UI as FU } from "@/lib/constants/profile-details";
import { RELATED_RELATIONSHIP_IDS } from "@/lib/constants/related-profiles";
import { cn } from "@/lib/utils";
import type { FamilyAddMemberFieldsProps } from "@/types/ui/family-add-member-fields";

export function FamilyAddMemberFields({
  firstName,
  lastName,
  relationship,
  dob,
  tob,
  pob,
  pobFull,
  location,
  locationFull,
  birthLocked,
  errors,
  labels,
  onFirstName,
  onLastName,
  onRelationship,
  onDob,
  onTob,
  onPob,
  onLocation,
  onBirthLockedTap,
}: FamilyAddMemberFieldsProps) {
  const layout = MARATHON_CHECKOUT;
  const fieldUi = FAMILY_FORM_UI;

  return (
    <>
      <label className={layout.fieldStack}>
        <FamilyRequiredLabel className={layout.label}>
          {labels.firstName}
        </FamilyRequiredLabel>
        <Input
          className={cn(fieldUi.field, errors.firstName && FU.inputError)}
          value={firstName}
          onChange={(e) => onFirstName(e.target.value)}
          required
        />
        {errors.firstName ? (
          <p className={FU.errorText}>{errors.firstName}</p>
        ) : null}
      </label>
      <label className={layout.fieldStack}>
        <FamilyRequiredLabel className={layout.label}>
          {labels.lastName}
        </FamilyRequiredLabel>
        <Input
          className={cn(fieldUi.field, errors.lastName && FU.inputError)}
          value={lastName}
          onChange={(e) => onLastName(e.target.value)}
          required
        />
        {errors.lastName ? (
          <p className={FU.errorText}>{errors.lastName}</p>
        ) : null}
      </label>
      <label className={layout.fieldStack}>
        <FamilyRequiredLabel className={layout.label}>
          {labels.relationship}
        </FamilyRequiredLabel>
        <select
          className={cn(fieldUi.field, errors.relationship && FU.inputError)}
          value={relationship}
          onChange={(e) => onRelationship(e.target.value)}
          required
        >
          <option value="" disabled>
            {labels.relationship}
          </option>
          {RELATED_RELATIONSHIP_IDS.map((id) => (
            <option key={id} value={id}>
              {labels.relations[id]}
            </option>
          ))}
        </select>
        {errors.relationship ? (
          <p className={FU.errorText}>{errors.relationship}</p>
        ) : null}
      </label>
      <label className={layout.fieldStack}>
        <FamilyRequiredLabel className={layout.label}>
          {labels.dateOfBirth}
        </FamilyRequiredLabel>
        <FamilyBirthLockedTap
          locked={birthLocked}
          onLockedTap={onBirthLockedTap}
        >
          <Input
            className={cn(fieldUi.field, errors.dob && FU.inputError)}
            type="date"
            value={dob}
            onChange={(e) => onDob(e.target.value)}
            required
            disabled={birthLocked}
          />
        </FamilyBirthLockedTap>
        {errors.dob ? <p className={FU.errorText}>{errors.dob}</p> : null}
      </label>
      <label className={layout.fieldStack}>
        <FamilyRequiredLabel className={layout.label}>
          {labels.timeOfBirth}
        </FamilyRequiredLabel>
        <FamilyBirthLockedTap
          locked={birthLocked}
          onLockedTap={onBirthLockedTap}
        >
          <Input
            className={cn(fieldUi.field, errors.tob && FU.inputError)}
            type="time"
            value={tob}
            onChange={(e) => onTob(e.target.value)}
            required
            disabled={birthLocked}
          />
        </FamilyBirthLockedTap>
        {errors.tob ? <p className={FU.errorText}>{errors.tob}</p> : null}
      </label>
      <FamilyBirthLockedTap
        locked={birthLocked}
        onLockedTap={onBirthLockedTap}
        className="relative"
      >
        <ProfileLocationField
          label={labels.placeOfBirth}
          value={pob}
          fullLocation={pobFull}
          isEditable={!birthLocked}
          required
          hasError={Boolean(errors.placeOfBirth)}
          errorMessage={errors.placeOfBirth}
          placeholder={labels.birthCity}
          labelClassName={layout.label}
          inputClassName={cn(layout.locationField, "font-normal")}
          onChange={onPob}
        />
      </FamilyBirthLockedTap>
      <ProfileLocationField
        label={labels.currentLocation}
        value={location}
        fullLocation={locationFull}
        isEditable
        required
        hasError={Boolean(errors.currentLocation)}
        errorMessage={errors.currentLocation}
        placeholder={labels.liveCity}
        labelClassName={layout.label}
        inputClassName={cn(layout.locationField, "font-normal")}
        onChange={onLocation}
      />
    </>
  );
}
