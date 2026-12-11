"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FamilyAddMemberFields } from "@/components/family/FamilyAddMemberFields";
import { useI18nConstants } from "@/hooks/useT";
import { useFamilyMembers } from "@/hooks/useFamilyMembers";
import { FAMILY_COPY, FAMILY_FORM_UI } from "@/lib/constants/family-ui";
import { PROFILE_FORM_VALIDATION } from "@/lib/constants/profile-form-validation";
import {
  buildFamilyMemberPayload,
  isFamilyBirthLocked,
  toTimeInput,
} from "@/lib/family-form";
import { translateFamilyMemberFieldErrors } from "@/lib/family-form-error-messages";
import {
  familyMemberFieldErrors,
  hasFamilyMemberFieldErrors,
  type FamilyMemberFieldErrors,
} from "@/lib/family-form-validation";
import { MARATHON_CHECKOUT } from "@/lib/constants/marathon-checkout";
import { MARATHON_COPY } from "@/lib/constants/marathon";
import { MARATHON_FLOW_COPY } from "@/lib/constants/marathon-flow-copy";
import { PROFILE_DETAILS } from "@/lib/constants/profile-details";
import { RELATED_RELATIONSHIP_COPY } from "@/lib/constants/related-profiles";
import {
  showErrorAppSnackBar,
  showInfoAppSnackBar,
  showSuccessAppSnackBar,
} from "@/lib/app-snackbar";
import { getAxiosErrorDetail } from "@/lib/axios-error-detail";
import { cn } from "@/lib/utils";
import type { FamilyAddMemberFormProps } from "@/types";

export function FamilyAddMemberForm({
  onCancel,
  onSaved,
  member = null,
}: FamilyAddMemberFormProps) {
  const copy = useI18nConstants(FAMILY_COPY);
  const marathon = useI18nConstants(MARATHON_COPY);
  const flow = useI18nConstants(MARATHON_FLOW_COPY);
  const details = useI18nConstants(PROFILE_DETAILS);
  const validation = useI18nConstants(PROFILE_FORM_VALIDATION);
  const relations = useI18nConstants(RELATED_RELATIONSHIP_COPY);
  const layout = MARATHON_CHECKOUT;
  const fieldUi = FAMILY_FORM_UI;
  const { addMember, editMember } = useFamilyMembers();
  const isEdit = Boolean(member);
  const birthLocked = isFamilyBirthLocked(member);

  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<FamilyMemberFieldErrors>({});
  const [firstName, setFirstName] = useState(member?.first_name ?? "");
  const [lastName, setLastName] = useState(member?.last_name ?? "");
  const [relationship, setRelationship] = useState(member?.relationship ?? "");
  const [dob, setDob] = useState(member?.date_of_birth ?? "");
  const [tob, setTob] = useState(toTimeInput(member?.time_of_birth));
  const [pob, setPob] = useState(member?.place_of_birth ?? "");
  const [pobFull, setPobFull] = useState(member?.place_of_birth ?? "");
  const [location, setLocation] = useState(member?.preferred_location ?? "");
  const [locationFull, setLocationFull] = useState(
    member?.preferred_location ?? ""
  );

  function clearError(field: keyof FamilyMemberFieldErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const birthPlace = (pobFull || pob).trim();
    const currentPlace = (locationFull || location).trim();
    const fieldErrors = translateFamilyMemberFieldErrors(
      familyMemberFieldErrors({
        firstName,
        lastName,
        relationship,
        dob,
        tob,
        birthPlace,
        currentPlace,
      }),
      validation,
      copy.selectRelationship
    );
    setErrors(fieldErrors);
    if (hasFamilyMemberFieldErrors(fieldErrors)) return;

    const payload = buildFamilyMemberPayload({
      firstName,
      lastName,
      relationship,
      dob,
      tob,
      birthPlace,
      currentPlace,
    });
    setBusy(true);
    try {
      if (member) await editMember(member.id, payload);
      else await addMember(payload);
      showSuccessAppSnackBar(isEdit ? copy.memberUpdated : copy.memberAdded);
      onSaved();
    } catch (err) {
      showErrorAppSnackBar(
        getAxiosErrorDetail(err) ||
          (isEdit ? copy.actionFailed : copy.premiumRequired)
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className={cn(layout.pair, "mt-0")} noValidate>
      <p className={cn(layout.span, layout.stepTitle)}>
        {isEdit ? copy.editMember : copy.addMember}
      </p>
      <FamilyAddMemberFields
        firstName={firstName}
        lastName={lastName}
        relationship={relationship}
        dob={dob}
        tob={tob}
        pob={pob}
        pobFull={pobFull}
        location={location}
        locationFull={locationFull}
        birthLocked={birthLocked}
        errors={errors}
        labels={{
          firstName: copy.firstName,
          lastName: copy.lastName,
          relationship: marathon.relationship,
          dateOfBirth: copy.dateOfBirth,
          timeOfBirth: copy.timeOfBirth,
          placeOfBirth: copy.placeOfBirth,
          currentLocation: details.currentLocation,
          birthCity: flow.birthCity,
          liveCity: flow.liveCity,
          relations,
        }}
        onFirstName={(value) => {
          setFirstName(value);
          clearError("firstName");
        }}
        onLastName={(value) => {
          setLastName(value);
          clearError("lastName");
        }}
        onRelationship={(value) => {
          setRelationship(value);
          clearError("relationship");
        }}
        onDob={(value) => {
          setDob(value);
          clearError("dob");
        }}
        onTob={(value) => {
          setTob(value);
          clearError("tob");
        }}
        onPob={(city, full) => {
          setPob(city);
          setPobFull(full);
          clearError("placeOfBirth");
        }}
        onLocation={(city, full) => {
          setLocation(city);
          setLocationFull(full);
          clearError("currentLocation");
        }}
        onBirthLockedTap={() => {
          showInfoAppSnackBar(copy.birthEditLocked);
        }}
      />
      {birthLocked ? (
        <p className={cn(layout.span, "text-xs text-black/50")}>
          {copy.birthEditLocked}
        </p>
      ) : null}
      <div className={fieldUi.actions}>
        <Button
          type="button"
          variant="outline"
          className={fieldUi.cancelBtn}
          onClick={onCancel}
          disabled={busy}
        >
          {copy.cancel}
        </Button>
        <Button type="submit" disabled={busy} className={fieldUi.saveBtn}>
          {busy ? copy.saveMemberBusy : copy.saveMember}
        </Button>
      </div>
    </form>
  );
}
