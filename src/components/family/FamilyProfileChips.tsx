"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  SwitcherCheck,
  SwitcherChevron,
} from "@/components/family/family-switcher-icons";
import { useI18nConstants } from "@/hooks/useT";
import { useFamilyMembers } from "@/hooks/useFamilyMembers";
import { userInitialsFromProfile } from "@/lib/chat-helpers";
import { FAMILY_COPY } from "@/lib/constants/family-ui";
import { FAMILY_SWITCHER_UI as UI } from "@/lib/constants/family-switcher-ui";
import {
  RELATED_RELATIONSHIP_COPY,
  relatedRelationshipLabel,
} from "@/lib/constants/related-profiles";
import { ROUTES } from "@/lib/constants/routes";
import { useAuthStore } from "@/store/auth.store";
import type { FamilyProfileChipsProps } from "@/types/ui/family";
import { cn } from "@/lib/utils";

function memberInitials(first: string, last: string): string {
  return `${(first || "?").charAt(0)}${(last || "").charAt(0)}`.toUpperCase();
}

/** Header profile switcher — shown when the account has family members. */
export function FamilyProfileChips({ className }: FamilyProfileChipsProps) {
  const copy = useI18nConstants(FAMILY_COPY);
  const relationLabels = useI18nConstants(RELATED_RELATIONSHIP_COPY);
  const user = useAuthStore((s) => s.user);
  const { members, activeCustomerId, selectPrimary, selectMember, loading } =
    useFamilyMembers();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDocClick(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  if (loading || members.length === 0) return null;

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
  const isFamilyActive = Boolean(activeMember);
  const activeLabel = activeMember
    ? activeMember.first_name || activeMember.display_name || copy.family
    : copy.primary;
  const activeInitials = activeMember
    ? memberInitials(activeMember.first_name, activeMember.last_name)
    : ownerInitials;
  function pick(customerId: number, member?: (typeof members)[number]) {
    if (customerId <= 0) selectPrimary();
    else selectMember(customerId, member);
    setOpen(false);
  }
  return (
    <div ref={rootRef} className={cn(UI.root, className)}>
      <button
        type="button"
        className={cn(UI.trigger, open && UI.triggerOpen)}
        aria-label={copy.switchProfile}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((v) => !v)}
      >
        <span
          className={cn(
            UI.triggerAvatar,
            isFamilyActive && UI.triggerAvatarFamily
          )}
          aria-hidden
        >
          {activeInitials}
        </span>
        <span className={UI.triggerLabel}>{activeLabel}</span>
        <SwitcherChevron
          className={cn(UI.triggerChevron, open && UI.triggerChevronOpen)}
        />
      </button>

      {open ? (
        <div className={UI.panel} role="listbox" aria-label={copy.switchProfile}>
          <div className={UI.header}>
            <span
              className={cn(
                UI.headerAvatar,
                !isFamilyActive && UI.headerAvatarPrimary
              )}
              aria-hidden
            >
              {activeInitials}
            </span>
            <div className={UI.headerText}>
              <p className={UI.headerName}>{activeLabel}</p>
              <p className={UI.headerHint}>{copy.switchProfile}</p>
            </div>
          </div>

          <div className={UI.list}>
            <button
              type="button"
              role="option"
              aria-selected={activeCustomerId === 0}
              className={cn(
                UI.option,
                activeCustomerId === 0 && UI.optionActive
              )}
              onClick={() => pick(0)}
            >
              <span
                className={cn(
                  UI.optionAvatar,
                  activeCustomerId === 0 && UI.optionAvatarActive
                )}
              >
                {ownerInitials}
              </span>
              <span className={UI.optionBody}>
                <span className={UI.optionText}>{copy.primary}</span>
                <span className={UI.optionMeta}>
                  {ownerFull || copy.accountOwner}
                </span>
              </span>
              {activeCustomerId === 0 ? (
                <SwitcherCheck className={UI.optionCheck} />
              ) : null}
            </button>

            {members.map((m) => {
              const cid = m.customer_id ?? 0;
              const selected = activeCustomerId === cid && cid > 0;
              const label = m.first_name || m.display_name || copy.family;
              const pending = m.pending_answers_count ?? 0;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={cn(UI.option, selected && UI.optionActive)}
                  onClick={() => pick(cid, m)}
                >
                  <span
                    className={cn(
                      UI.optionAvatar,
                      selected && UI.optionAvatarActive
                    )}
                  >
                    {memberInitials(m.first_name, m.last_name)}
                  </span>
                  <span className={UI.optionBody}>
                    <span className={UI.optionText}>{label}</span>
                    <span className={UI.optionMeta}>
                      {relatedRelationshipLabel(relationLabels, m.relationship)}
                    </span>
                  </span>
                  {pending > 0 ? (
                    <span className={UI.optionBadge}>
                      {pending > 9 ? "9+" : pending}
                    </span>
                  ) : null}
                  {selected ? (
                    <SwitcherCheck className={UI.optionCheck} />
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Only the account holder manages family members. */}
          {isFamilyActive ? null : (
            <div className={UI.footer}>
              <Link
                href={`${ROUTES.settings}/family`}
                className={UI.footerLink}
                onClick={() => setOpen(false)}
              >
                {copy.manageFamily}
              </Link>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
