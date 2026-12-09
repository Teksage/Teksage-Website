"use client";

import { useI18nConstants } from "@/hooks/useT";
import { FAMILY_COPY, FAMILY_GATE_UI } from "@/lib/constants/family-ui";
import {
  RELATED_RELATIONSHIP_COPY,
  relatedRelationshipLabel,
} from "@/lib/constants/related-profiles";
import { cn } from "@/lib/utils";
import type { FamilyMemberCardProps } from "@/types";

function memberInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]!.charAt(0)}${parts[1]!.charAt(0)}`.toUpperCase();
}

function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden fill="none">
      <path
        d="M4 20h4.5L19 9.5 14.5 5 4 15.5V20z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 7.5 16.5 11.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden fill="none">
      <path
        d="M5 7h14M9 7V5h6v2M8 7l1 12h6l1-12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FamilyMemberCard({
  member,
  onEdit,
  onRemove,
}: FamilyMemberCardProps) {
  const copy = useI18nConstants(FAMILY_COPY);
  const relations = useI18nConstants(RELATED_RELATIONSHIP_COPY);
  const ui = FAMILY_GATE_UI;
  const name =
    member.display_name ||
    `${member.first_name} ${member.last_name}`.trim() ||
    copy.family;

  return (
    <li className={ui.memberCard}>
      <div className={ui.memberAvatar} aria-hidden>
        <span className={ui.memberAvatarText}>{memberInitials(name)}</span>
      </div>
      <div className={ui.memberBody}>
        <p className={ui.memberName}>{name}</p>
        <p className={ui.memberMeta}>
          {relatedRelationshipLabel(relations, member.relationship)}
          {member.preferred_location
            ? ` · ${member.preferred_location}`
            : null}
        </p>
      </div>
      <div className={ui.memberActions}>
        <button
          type="button"
          className={ui.iconBtn}
          aria-label={copy.editAction}
          onClick={() => onEdit(member)}
        >
          <PencilIcon />
        </button>
        <button
          type="button"
          className={cn(ui.iconBtnDanger)}
          aria-label={copy.removeMember}
          onClick={() => onRemove(member.id)}
        >
          <TrashIcon />
        </button>
      </div>
    </li>
  );
}
