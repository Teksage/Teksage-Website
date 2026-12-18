"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useActiveProfileDisplay } from "@/hooks/useActiveProfileDisplay";
import { useI18nConstants } from "@/hooks/useT";
import { switchActiveProfile } from "@/lib/active-profile";
import { FAMILY_COPY, FAMILY_GATE_UI } from "@/lib/constants/family-ui";

/**
 * Account-only screens (profile, WhatsApp, family management, delete account,
 * change contact). While a family member chip is active these would edit the
 * account holder, so show a "switch back" prompt instead.
 */
export function PrimaryOnlyGuard({ children }: { children: ReactNode }) {
  const copy = useI18nConstants(FAMILY_COPY);
  const ui = FAMILY_GATE_UI;
  const { isFamilyActive, displayName, accountName } = useActiveProfileDisplay();
  const [switching, setSwitching] = useState(false);

  if (!isFamilyActive) return <>{children}</>;

  const ownerName = accountName || copy.accountOwner;

  return (
    <div className={ui.emptyPanel}>
      <div>
        <p className={ui.emptyTitle}>{copy.primaryOnlyTitle}</p>
        <p className={ui.emptyBody}>
          {copy.primaryOnlyBody.replace("{name}", displayName)}
        </p>
      </div>
      <Button
        type="button"
        className={ui.cta}
        disabled={switching}
        onClick={async () => {
          setSwitching(true);
          await switchActiveProfile({ customerId: 0, displayName: ownerName });
        }}
      >
        {switching
          ? copy.switchingProfile
          : copy.primaryOnlySwitch.replace("{name}", ownerName)}
      </Button>
    </div>
  );
}

/** True while a family member chip is active (hide account-only entries). */
export function useIsMemberActive(): boolean {
  return useActiveProfileDisplay().isFamilyActive;
}
