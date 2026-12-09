"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProfileLocationField } from "@/components/settings/ProfileLocationField";
import { useI18nConstants } from "@/hooks/useT";
import { useFamilyMembers } from "@/hooks/useFamilyMembers";
import { FAMILY_COPY, FAMILY_FORM_UI } from "@/lib/constants/family-ui";
import {
  buildFamilyMemberPayload,
  isFamilyBirthLocked,
  toTimeInput,
} from "@/lib/family-form";
import { MARATHON_CHECKOUT } from "@/lib/constants/marathon-checkout";
import { MARATHON_COPY } from "@/lib/constants/marathon";
import { MARATHON_FLOW_COPY } from "@/lib/constants/marathon-flow-copy";
import { PROFILE_DETAILS } from "@/lib/constants/profile-details";
import {
  RELATED_RELATIONSHIP_COPY,
  RELATED_RELATIONSHIP_IDS,
} from "@/lib/constants/related-profiles";
import { showErrorAppSnackBar, showSuccessAppSnackBar } from "@/lib/app-snackbar";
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
  const relations = useI18nConstants(RELATED_RELATIONSHIP_COPY);
  const layout = MARATHON_CHECKOUT;
  const fieldUi = FAMILY_FORM_UI;
  const { addMember, editMember } = useFamilyMembers();
  const isEdit = Boolean(member);
  const birthLocked = isFamilyBirthLocked(member);

  const [busy, setBusy] = useState(false);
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

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!relationship) {
      showErrorAppSnackBar(marathon.relationshipRequired);
      return;
    }
    const birthPlace = (pobFull || pob).trim();
    const currentPlace = (locationFull || location).trim() || birthPlace;
    if (!birthPlace) {
      showErrorAppSnackBar(copy.placeOfBirth);
      return;
    }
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
      showSuccessAppSnackBar(isEdit ? copy.editMember : copy.addMember);
      onSaved();
    } catch (err) {
      showErrorAppSnackBar(getAxiosErrorDetail(err) || copy.premiumRequired);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className={cn(layout.pair, "mt-0")}>
      <p className={cn(layout.span, layout.stepTitle)}>
        {isEdit ? copy.editMember : copy.addMember}
      </p>
      <label className={layout.fieldStack}>
        <span className={layout.label}>{copy.firstName}</span>
        <Input className={fieldUi.field} value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
      </label>
      <label className={layout.fieldStack}>
        <span className={layout.label}>{copy.lastName}</span>
        <Input className={fieldUi.field} value={lastName} onChange={(e) => setLastName(e.target.value)} required />
      </label>
      <label className={cn(layout.fieldStack, layout.span)}>
        <span className={layout.label}>{marathon.relationship}</span>
        <select className={fieldUi.select} value={relationship} onChange={(e) => setRelationship(e.target.value)} required>
          <option value="">{marathon.relationship}</option>
          {RELATED_RELATIONSHIP_IDS.map((id) => (
            <option key={id} value={id}>{relations[id]}</option>
          ))}
        </select>
      </label>
      <label className={layout.fieldStack}>
        <span className={layout.label}>{copy.dateOfBirth}</span>
        <Input className={fieldUi.field} type="date" value={dob} onChange={(e) => setDob(e.target.value)} required disabled={birthLocked} />
      </label>
      <label className={layout.fieldStack}>
        <span className={layout.label}>{copy.timeOfBirth}</span>
        <Input className={fieldUi.field} type="time" value={tob} onChange={(e) => setTob(e.target.value)} required disabled={birthLocked} />
      </label>
      <ProfileLocationField
        label={copy.placeOfBirth}
        value={pob}
        fullLocation={pobFull}
        isEditable={!birthLocked}
        placeholder={flow.birthCity}
        labelClassName={layout.label}
        inputClassName={cn(layout.locationField, "font-normal")}
        onChange={(city, full) => { setPob(city); setPobFull(full); }}
      />
      <ProfileLocationField
        label={details.currentLocation}
        value={location}
        fullLocation={locationFull}
        isEditable
        placeholder={flow.liveCity}
        labelClassName={layout.label}
        inputClassName={cn(layout.locationField, "font-normal")}
        onChange={(city, full) => { setLocation(city); setLocationFull(full); }}
      />
      {birthLocked ? (
        <p className={cn(layout.span, "text-xs text-black/50")}>{copy.birthEditLocked}</p>
      ) : null}
      <div className={fieldUi.actions}>
        <Button type="button" variant="outline" className={fieldUi.cancelBtn} onClick={onCancel} disabled={busy}>
          {copy.cancel}
        </Button>
        <Button type="submit" disabled={busy} className={fieldUi.saveBtn}>
          {busy ? copy.saveMemberBusy : copy.saveMember}
        </Button>
      </div>
    </form>
  );
}
