"use client";

import { useState } from "react";
import Image from "next/image";
import { useI18nConstants } from "@/hooks/useT";
import { FamilyAddMemberForm } from "@/components/family/FamilyAddMemberForm";
import { FamilyMemberCard } from "@/components/family/FamilyMemberCard";
import { FamilyPremiumGate } from "@/components/family/FamilyPremiumGate";
import { SettingsModalDialog } from "@/components/settings/SettingsModalDialog";
import { useFamilyMembers } from "@/hooks/useFamilyMembers";
import { usePremiumAccess } from "@/hooks/usePremiumAccess";
import {
  FAMILY_COPY,
  FAMILY_LIMITS,
  FAMILY_GATE_UI,
} from "@/lib/constants/family-ui";
import { SETTINGS_ASSETS } from "@/lib/constants/assets";
import { Button } from "@/components/ui/button";
import {
  showErrorAppSnackBar,
  showSuccessAppSnackBar,
} from "@/lib/app-snackbar";
import { getAxiosErrorDetail } from "@/lib/axios-error-detail";
import { cn } from "@/lib/utils";
import type { FamilyMember } from "@/types/family";

export function SettingsFamilyView() {
  const copy = useI18nConstants(FAMILY_COPY);
  const ui = FAMILY_GATE_UI;
  const { members, loading, removeMember, refresh } = useFamilyMembers();
  const { accountHasPremium, loading: premiumLoading } = usePremiumAccess();
  const [mode, setMode] = useState<"list" | "add" | "edit">("list");
  const [editing, setEditing] = useState<FamilyMember | null>(null);
  const [removing, setRemoving] = useState<FamilyMember | null>(null);
  const [removeBusy, setRemoveBusy] = useState(false);
  const canAdd = accountHasPremium && members.length < FAMILY_LIMITS.maxActive;
  const showGate = !accountHasPremium && members.length === 0;

  async function confirmRemove() {
    if (!removing) return;
    setRemoveBusy(true);
    try {
      await removeMember(removing.id);
      setRemoving(null);
      showSuccessAppSnackBar(copy.memberRemoved);
      await refresh();
    } catch (err) {
      showErrorAppSnackBar(getAxiosErrorDetail(err) || copy.actionFailed);
    } finally {
      setRemoveBusy(false);
    }
  }

  const removeName =
    removing?.display_name ||
    [removing?.first_name, removing?.last_name].filter(Boolean).join(" ").trim() ||
    copy.family;
  const removeMessage = copy.removeConfirmBody.replace("{name}", removeName);

  // Premium gates adding only; existing members stay editable/removable.
  if ((mode === "add" && accountHasPremium) || mode === "edit") {
    return (
      <div className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_1px_6px_rgb(0_0_0_/_0.04)] sm:p-5">
        <FamilyAddMemberForm
          member={mode === "edit" ? editing : null}
          onCancel={() => {
            setMode("list");
            setEditing(null);
          }}
          onSaved={() => {
            setMode("list");
            setEditing(null);
            void refresh();
          }}
        />
      </div>
    );
  }

  if (premiumLoading || loading) {
    return (
      <div className={cn(ui.panel, "px-5 py-8 text-black/45")}>…</div>
    );
  }

  if (showGate) {
    return <FamilyPremiumGate />;
  }

  return (
    <div className="space-y-4">
      <div className={ui.headerRow}>
        <h2 className={ui.headerTitle}>{copy.membersTitle}</h2>
        {canAdd ? (
          <Button
            type="button"
            onClick={() => {
              setEditing(null);
              setMode("add");
            }}
          >
            {copy.addMember}
          </Button>
        ) : !accountHasPremium ? (
          <p className="text-xs text-black/50">{copy.premiumRequired}</p>
        ) : members.length >= FAMILY_LIMITS.maxActive ? (
          <p className="text-xs text-black/50">{copy.maxReached}</p>
        ) : null}
      </div>

      {members.length === 0 ? (
        <div className={ui.emptyPanel}>
          <div className={ui.emptyIconWrap}>
            <Image
              src={SETTINGS_ASSETS.profile}
              alt=""
              width={24}
              height={24}
              unoptimized
              className={ui.emptyIcon}
            />
          </div>
          <div>
            <h3 className={ui.emptyTitle}>{copy.emptyTitle}</h3>
            <p className={ui.emptyBody}>{copy.emptyBody}</p>
          </div>
        </div>
      ) : (
        <ul className={ui.list}>
          {members.map((m) => (
            <FamilyMemberCard
              key={m.id}
              member={m}
              onEdit={(member) => {
                setEditing(member);
                setMode("edit");
              }}
              onRemove={(id) => {
                const row = members.find((m) => m.id === id) ?? null;
                setRemoving(row);
              }}
            />
          ))}
        </ul>
      )}
      <SettingsModalDialog
        open={removing != null}
        onClose={() => {
          if (removeBusy) return;
          setRemoving(null);
        }}
        message={`${copy.removeConfirmTitle}\n\n${removeMessage}`}
        cancelLabel={copy.cancel}
        confirmLabel={copy.removeConfirmCta}
        confirmDisabled={removeBusy}
        onConfirm={() => {
          void confirmRemove();
        }}
      />
    </div>
  );
}
