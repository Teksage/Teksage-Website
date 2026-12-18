/** Dispatched after a subscription payment so layout chrome reloads Premium. */
export const PREMIUM_ACCESS_CHANGED_EVENT = "teksage:premium-access-changed";

export function notifyPremiumAccessChanged(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(PREMIUM_ACCESS_CHANGED_EVENT));
}
