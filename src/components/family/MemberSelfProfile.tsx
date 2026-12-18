"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FamilyAddMemberForm } from "@/components/family/FamilyAddMemberForm";
import { useFamilyMembers } from "@/hooks/useFamilyMembers";
import { useI18nConstants } from "@/hooks/useT";
import { FAMILY_COPY, FAMILY_GATE_UI } from "@/lib/constants/family-ui";
import { ROUTES } from "@/lib/constants";
import { getActiveCustomerId } from "@/lib/active-profile";
import { cn } from "@/lib/utils";

/**
 * Profile page while a family member chip is active: the member edits their
 * own details (name, birth details, location). Account fields (email,
 * mobile, WhatsApp) stay with the account holder.
 */
export function MemberSelfProfile() {
  const copy = useI18nConstants(FAMILY_COPY);
  const router = useRouter();
  const { members, loading } = useFamilyMembers();
  const [formKey, setFormKey] = useState(0);
  const activeId = getActiveCustomerId();
  const member = members.find((m) => m.customer_id === activeId) ?? null;

  if (!member) {
    return (
      <div className={cn(FAMILY_GATE_UI.panel, "px-5 py-8 text-black/45")}>
        {loading ? "…" : copy.actionFailed}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_1px_6px_rgb(0_0_0_/_0.04)] sm:p-5">
      <FamilyAddMemberForm
        key={`${member.id}-${formKey}`}
        member={member}
        onCancel={() => router.push(ROUTES.settings)}
        // Remount with the saved values so the form shows what was stored.
        onSaved={() => setFormKey((k) => k + 1)}
      />
    </div>
  );
}
