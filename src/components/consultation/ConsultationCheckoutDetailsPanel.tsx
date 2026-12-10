"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useActiveProfileDisplay } from "@/hooks/useActiveProfileDisplay";
import { getActiveProfileMeta } from "@/lib/active-profile";
import { fetchFamilyMembers } from "@/lib/services/family";
import { useI18nConstants, useT } from "@/hooks/useT";
import { useViewerTimezone } from "@/hooks/useViewerTimezone";
import { cn } from "@/lib/utils";
import {
  CONSULTATION_CHECKOUT_FOCUS_CATEGORIES,
  CONSULTATION_CHECKOUT_LAYOUT,
  CONSULTATION_CHECKOUT_SCREEN,
} from "@/lib/constants/consultation-checkout";
import { ROUTES } from "@/lib/constants";
import { consultationInitialsFromDisplayName } from "@/lib/consultation-display";
import {
  formatConsultationBookingDate,
  formatConsultationBookingTimeRange,
  formatProfileDateOfBirth,
  formatProfileTimeOfBirth,
} from "@/lib/consultation-booking-format";
import { bcp47FromAppLocale } from "@/lib/i18n/locale";
import type { ConsultationCheckoutDetailsPanelProps } from "@/types/ui/consultation";

function formatNameCopy(template: string, name: string): string {
  return template.replace("{name}", name);
}

export function ConsultationCheckoutDetailsPanel({
  booking,
  profile,
  astrologerPicture,
  langLabel,
  focusTopics,
  question,
  birthLabels,
  inviteEmailSlot,
  onToggleFocus,
  onQuestionChange,
  onChangeAstrologer,
  onReschedule,
}: ConsultationCheckoutDetailsPanelProps) {
  const CC = useI18nConstants(CONSULTATION_CHECKOUT_SCREEN);
  const { locale, t } = useT();
  const viewerZone = useViewerTimezone();
  const dateLocale = bcp47FromAppLocale(locale);
  const L = CONSULTATION_CHECKOUT_LAYOUT;
  // Multi-profile: make it obvious whose chart this consultation is for.
  const activeProfile = useActiveProfileDisplay();
  const [memberRelation, setMemberRelation] = useState("");
  useEffect(() => {
    if (!activeProfile.isFamilyActive) {
      setMemberRelation("");
      return;
    }
    const relatedId = getActiveProfileMeta()?.relatedProfileId ?? 0;
    let cancelled = false;
    fetchFamilyMembers()
      .then((rows) => {
        if (cancelled) return;
        const row = rows.find((m) => m.id === relatedId);
        const rel = (row?.relationship ?? "").trim();
        setMemberRelation(rel ? rel[0].toUpperCase() + rel.slice(1) : "");
      })
      .catch(() => {
        if (!cancelled) setMemberRelation("");
      });
    return () => {
      cancelled = true;
    };
  }, [activeProfile.isFamilyActive, activeProfile.activeCustomerId]);
  const bookingForName = activeProfile.displayName || "";
  const bookingForRelation = activeProfile.isFamilyActive
    ? memberRelation
    : CC.bookingForSelf;
  const astroSubtitle = [
    CC.videoCallLabel,
    langLabel,
    CC.sessionMinutesLabel,
  ]
    .filter(Boolean)
    .join(" · ");

  const birthCells = [
    {
      label: birthLabels.dob,
      value: formatProfileDateOfBirth(profile?.dateOfBirth, dateLocale),
    },
    {
      label: birthLabels.tob,
      value: formatProfileTimeOfBirth(profile?.timeOfBirth, dateLocale),
    },
    { label: birthLabels.pob, value: profile?.placeOfBirth?.trim() || "—" },
    { label: birthLabels.rasi, value: profile?.rashi?.trim() || "—" },
    {
      label: birthLabels.nakshatram,
      value: profile?.nakshatra?.trim() || "—",
    },
    { label: CC.callLanguageLabel, value: langLabel || "—" },
  ];

  return (
    <div className={L.leftCol}>
      <div className={L.sessionCard}>
        <div className={L.sessionHeader}>
          <div className={L.astroRow}>
            <div className={L.astroAvatar}>
              {astrologerPicture ? (
                <Image
                  src={astrologerPicture}
                  alt={booking.astrologerName}
                  width={48}
                  height={48}
                  unoptimized
                  className={L.astroAvatarImg}
                />
              ) : (
                <span className={L.astroAvatarInitials}>
                  {consultationInitialsFromDisplayName(booking.astrologerName)}
                </span>
              )}
            </div>
            <div className={L.astroMeta}>
              <p className={L.astroName}>{booking.astrologerName}</p>
              <p className={L.astroSub}>{astroSubtitle}</p>
            </div>
            <button type="button" onClick={onChangeAstrologer} className={L.textLink}>
              {CC.changeAstrologer}
            </button>
          </div>
        </div>

        <div className={L.sessionBody}>
          <div className={L.whenRow}>
            <div className={L.whenBlock}>
              <p className={L.whenLabel}>{CC.whenLabel}</p>
              <p className={L.whenValue}>
                {formatConsultationBookingDate(
                  booking.slotStart,
                  dateLocale,
                  viewerZone
                )}{" "}
                ·{" "}
                {formatConsultationBookingTimeRange(
                  booking.slotStart,
                  booking.slotEnd,
                  dateLocale,
                  viewerZone
                )}
              </p>
            </div>
            <button type="button" onClick={onReschedule} className={L.outlineBtn}>
              {CC.reschedule}
            </button>
          </div>
        </div>
      </div>

      <div className={cn(L.card, L.cardBody)}>
        <div className={L.birthHeader}>
          <h2 className={L.birthTitle}>
            {activeProfile.isFamilyActive && bookingForName
              ? formatNameCopy(CC.memberBirthDetailsTitle, bookingForName)
              : CC.birthDetailsTitle}
          </h2>
          <a
            href={
              activeProfile.isFamilyActive
                ? `${ROUTES.settings}/family`
                : ROUTES.profile
            }
            className={L.textLink}
          >
            {CC.editProfile}
          </a>
        </div>
        {bookingForName ? (
          <p className="mb-3 text-sm text-black/60">
            {CC.bookingForLabel}:{" "}
            <span className="font-semibold text-[var(--color-brand-black)]">
              {bookingForName}
              {bookingForRelation ? ` (${bookingForRelation})` : ""}
            </span>
          </p>
        ) : null}
        <div className={L.birthGrid}>
          {birthCells.map(({ label, value }) => (
            <div key={label} className={L.birthCell}>
              <p className={L.birthCellLabel}>{label}</p>
              <p className={L.birthCellValue}>{value}</p>
            </div>
          ))}
        </div>
        {inviteEmailSlot}
      </div>

      <div className={cn(L.card, L.cardBody)}>
        <h2 className={L.focusTitle}>
          {formatNameCopy(CC.focusTitle, booking.astrologerName.split(/\s+/)[0] ?? "them")}
        </h2>
        <p className={L.focusHint}>{CC.focusHint}</p>
        <div className={L.focusChips}>
          {CONSULTATION_CHECKOUT_FOCUS_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onToggleFocus(cat)}
              className={cn(
                L.focusChip,
                focusTopics.includes(cat) ? L.focusChipActive : L.focusChipDefault
              )}
            >
              {t(cat)}
            </button>
          ))}
        </div>
        <textarea
          rows={3}
          value={question}
          onChange={(e) => onQuestionChange(e.target.value)}
          placeholder={CC.questionPlaceholder}
          className={L.focusTextarea}
        />
      </div>
    </div>
  );
}
