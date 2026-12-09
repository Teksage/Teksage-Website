"use client";

import { useI18nConstants } from "@/hooks/useT";
import { FAMILY_COPY, FAMILY_INVITE_UI } from "@/lib/constants/family-ui";
import type { FamilyInviteEmailFieldProps } from "@/types/ui/family";
import { cn } from "@/lib/utils";

export function FamilyInviteEmailField({
  useAccountEmail,
  inviteEmail,
  accountEmail,
  onUseAccountEmail,
  onUseOtherEmail,
  onInviteEmailChange,
}: FamilyInviteEmailFieldProps) {
  const copy = useI18nConstants(FAMILY_COPY);

  return (
    <div className={FAMILY_INVITE_UI.wrap}>
      <p className={FAMILY_INVITE_UI.title}>{copy.inviteTitle}</p>
      <p className={FAMILY_INVITE_UI.hint}>{copy.inviteHint}</p>
      <div className={FAMILY_INVITE_UI.options}>
        <button
          type="button"
          className={cn(
            FAMILY_INVITE_UI.option,
            useAccountEmail && FAMILY_INVITE_UI.optionActive
          )}
          onClick={onUseAccountEmail}
        >
          {copy.useMyEmail}
          {accountEmail ? ` (${accountEmail})` : ""}
        </button>
        <button
          type="button"
          className={cn(
            FAMILY_INVITE_UI.option,
            !useAccountEmail && FAMILY_INVITE_UI.optionActive
          )}
          onClick={onUseOtherEmail}
        >
          {copy.enterOtherEmail}
        </button>
      </div>
      {!useAccountEmail ? (
        <input
          type="email"
          className={FAMILY_INVITE_UI.input}
          value={inviteEmail}
          onChange={(e) => onInviteEmailChange(e.target.value)}
          placeholder={copy.inviteEmail}
          autoComplete="email"
        />
      ) : null}
    </div>
  );
}
