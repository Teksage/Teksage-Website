"use client";

import { useEffect, useState } from "react";
import {
  getActiveCustomerId,
  getActiveProfileMeta,
  type ActiveProfileMeta,
} from "@/lib/active-profile";
import { FAMILY_ACTIVE_PROFILE_CHANGED_EVENT } from "@/lib/constants/family-ui";
import { userInitialsFromProfile } from "@/lib/chat-helpers";
import { useAuthStore } from "@/store/auth.store";

function readMeta(): ActiveProfileMeta | null {
  return getActiveProfileMeta();
}

/** Greeting / avatar for the active Primary or family chip. */
export function useActiveProfileDisplay() {
  const user = useAuthStore((s) => s.user);
  const [activeCustomerId, setActiveCustomerId] = useState(0);
  const [meta, setMeta] = useState<ActiveProfileMeta | null>(null);

  useEffect(() => {
    function sync() {
      setActiveCustomerId(getActiveCustomerId());
      setMeta(readMeta());
    }
    sync();
    window.addEventListener(FAMILY_ACTIVE_PROFILE_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(FAMILY_ACTIVE_PROFILE_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const accountName =
    user?.name?.trim() ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ").trim() ||
    "";
  const isFamilyActive = activeCustomerId > 0 && Boolean(meta?.displayName);
  const displayName = isFamilyActive
    ? meta!.displayName
    : accountName;
  const firstName = isFamilyActive
    ? meta!.firstName || meta!.displayName
    : user?.firstName;
  const lastName = isFamilyActive ? meta!.lastName : user?.lastName;
  const initials = userInitialsFromProfile(firstName, lastName, displayName);

  return {
    activeCustomerId,
    isFamilyActive,
    displayName,
    firstName,
    lastName,
    initials,
    accountName,
  };
}
