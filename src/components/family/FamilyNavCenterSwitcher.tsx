"use client";

import { useMemo, useState } from "react";
import { FamilyProfileArcMenu } from "@/components/family/FamilyProfileArcMenu";
import { useI18nConstants } from "@/hooks/useT";
import { useFamilyMembers } from "@/hooks/useFamilyMembers";
import { userInitialsFromProfile } from "@/lib/chat-helpers";
import { FAMILY_ARC_MENU_UI as UI } from "@/lib/constants/family-arc-menu-ui";
import { FAMILY_COPY } from "@/lib/constants/family-ui";
import { useAuthStore } from "@/store/auth.store";
import type { FamilyNavCenterSwitcherProps } from "@/types/ui/family-profile-arc-menu";
import { cn } from "@/lib/utils";

function memberInitials(first: string, last: string): string {
  return `${(first || "?").charAt(0)}${(last || "").charAt(0)}`.toUpperCase();
}

/** Mobile bottom-nav center profile switcher with semi-circle menu. */
export function FamilyNavCenterSwitcher({
  className,
}: FamilyNavCenterSwitcherProps) {
  const copy = useI18nConstants(FAMILY_COPY);
  const user = useAuthStore((s) => s.user);
  const { members, activeCustomerId, selectPrimary, selectMember, loading } =
    useFamilyMembers();
  const [open, setOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);

  const ownerFirst = (user?.firstName ?? "").trim();
  const ownerLast = (user?.lastName ?? "").trim();
  const ownerFull =
    [ownerFirst, ownerLast].filter(Boolean).join(" ") ||
    (user?.name ?? "").trim();
  const ownerInitials = userInitialsFromProfile(
    ownerFirst,
    ownerLast,
    ownerFull || copy.primary
  );

  const activeMember = members.find(
    (m) => (m.customer_id ?? 0) === activeCustomerId && activeCustomerId > 0
  );
  const activeLabel = activeMember
    ? activeMember.first_name || activeMember.display_name || copy.family
    : copy.primary;
  const activeInitials = activeMember
    ? memberInitials(activeMember.first_name, activeMember.last_name)
    : ownerInitials;

  const items = useMemo(
    () => [
      {
        id: "primary",
        label: copy.primary,
        // Avatar = owner initials (e.g. UF); label stays "Primary".
        initials: ownerInitials,
        selected: activeCustomerId === 0,
        badge: 0,
        onSelect: () => {
          setOpen(false);
          selectPrimary();
        },
      },
      ...members.map((m) => {
        const cid = m.customer_id ?? 0;
        return {
          id: String(m.id),
          label: m.first_name || m.display_name || copy.family,
          initials: memberInitials(m.first_name, m.last_name),
          selected: activeCustomerId === cid && cid > 0,
          badge: m.pending_answers_count ?? 0,
          onSelect: () => {
            setOpen(false);
            selectMember(cid, m);
          },
        };
      }),
    ],
    [
      activeCustomerId,
      copy.family,
      copy.primary,
      members,
      ownerInitials,
      selectMember,
      selectPrimary,
    ]
  );

  if (loading || members.length === 0) return null;

  function onCenterClick() {
    setSpinning(true);
    window.setTimeout(() => setSpinning(false), 550);
    setOpen((v) => !v);
  }

  return (
    <div className={cn(UI.centerBtn, className)}>
      {open ? (
        <FamilyProfileArcMenu
          title={copy.switchProfile}
          items={items}
          onClose={() => setOpen(false)}
        />
      ) : null}
      <button
        type="button"
        spellCheck={false}
        className={cn(UI.centerOrb, spinning && UI.centerOrbSpin)}
        aria-label={copy.switchProfile}
        aria-expanded={open}
        onClick={onCenterClick}
      >
        {activeInitials}
      </button>
      <span spellCheck={false} className={UI.centerLabel}>
        {activeLabel}
      </span>
    </div>
  );
}
