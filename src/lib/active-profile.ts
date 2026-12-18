import { STORAGE_KEYS } from "@/lib/constants";
import { FAMILY_ACTIVE_PROFILE_CHANGED_EVENT } from "@/lib/constants/family-ui";

export type ActiveProfileMeta = {
  customerId: number;
  /** `related_profiles.id` — used for member billing. */
  relatedProfileId: number;
  displayName: string;
  firstName: string;
  lastName: string;
  /** Member preferred / current location — drives INR vs USD. */
  preferredLocation?: string;
};

/** 0 / missing = primary. Otherwise a member `customers.customer_id`. */
export function getActiveCustomerId(): number {
  if (typeof window === "undefined") return 0;
  const raw = localStorage.getItem(STORAGE_KEYS.activeCustomerId);
  const n = raw == null || raw === "" ? 0 : Number(raw);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function getActiveProfileMeta(): ActiveProfileMeta | null {
  if (typeof window === "undefined") return null;
  const customerId = getActiveCustomerId();
  if (customerId <= 0) return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.activeProfileMeta);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ActiveProfileMeta;
    if (!parsed || parsed.customerId !== customerId) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** Related-profile id for the active family chip, or null on Primary. */
export function getActiveRelatedProfileId(): number | null {
  const id = getActiveProfileMeta()?.relatedProfileId ?? 0;
  return id > 0 ? id : null;
}

export function setActiveCustomerId(customerId: number): void {
  if (typeof window === "undefined") return;
  if (!customerId || customerId <= 0) {
    localStorage.removeItem(STORAGE_KEYS.activeCustomerId);
    localStorage.removeItem(STORAGE_KEYS.activeProfileMeta);
    return;
  }
  localStorage.setItem(STORAGE_KEYS.activeCustomerId, String(customerId));
}

export function setActiveProfileMeta(meta: ActiveProfileMeta | null): void {
  if (typeof window === "undefined") return;
  if (!meta || meta.customerId <= 0) {
    localStorage.removeItem(STORAGE_KEYS.activeProfileMeta);
    return;
  }
  localStorage.setItem(STORAGE_KEYS.activeProfileMeta, JSON.stringify(meta));
}

export function notifyActiveProfileChanged(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(FAMILY_ACTIVE_PROFILE_CHANGED_EVENT));
}

/**
 * Persist the active chip and hard-reload so every feature (daily/weekly/
 * yearly/chat/panchang/etc.) refetches with the new X-Active-Customer-Id.
 */
export async function switchActiveProfile(input: {
  customerId: number;
  relatedProfileId?: number;
  displayName: string;
  firstName?: string;
  lastName?: string;
  preferredLocation?: string;
  onBeforeReload?: (label: string) => void;
}): Promise<void> {
  const customerId =
    Number.isFinite(input.customerId) && input.customerId > 0
      ? input.customerId
      : 0;
  const relatedProfileId =
    Number.isFinite(input.relatedProfileId) && (input.relatedProfileId ?? 0) > 0
      ? Number(input.relatedProfileId)
      : 0;
  const displayName = input.displayName.trim() || "Primary";
  const firstName = (input.firstName ?? displayName).trim();
  const lastName = (input.lastName ?? "").trim();
  const preferredLocation = (input.preferredLocation ?? "").trim();

  if (customerId > 0) {
    setActiveCustomerId(customerId);
    setActiveProfileMeta({
      customerId,
      relatedProfileId,
      displayName,
      firstName,
      lastName,
      preferredLocation: preferredLocation || undefined,
    });
  } else {
    setActiveCustomerId(0);
    setActiveProfileMeta(null);
  }

  // Fail closed: clear persisted Premium so a free member chip cannot briefly
  // inherit the previous chip's unlock before profile settings reload.
  try {
    const { useAuthStore } = await import("@/store/auth.store");
    const user = useAuthStore.getState().user;
    if (user) {
      useAuthStore.getState().updateUser({ isPremium: false });
    }
  } catch {
    /* store may be unavailable during SSR edge cases */
  }

  // Show the single global switch loader, then reload. Skip
  // notifyActiveProfileChanged — a full reload remounts everything, and
  // notifying here would spin a second in-page loader underneath.
  input.onBeforeReload?.(displayName);

  // Let the loader paint before tearing down the document.
  await new Promise((resolve) => window.setTimeout(resolve, 220));
  window.location.reload();
}
