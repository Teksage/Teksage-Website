/** Monthly plan — backend auto-pay webhook activates `plan_id` 1 only. */
export const SUBSCRIPTION_AUTO_PAY_PLAN_ID = 1;

/** Default checked state for the auto-renewal toggle on subscription checkout. */
export const SUBSCRIPTION_AUTO_PAY_DEFAULT_ENABLED = true;

export const SETTINGS_SUBSCRIPTIONS_AUTO_PAY = {
  toggleLabel: "I agree to recurring payments",
  toggleHint: "You can cancel anytime through the app.",
  autoRenewsEveryMonth: "Auto-renews every month",
  cancelAnytimeNote: "You can cancel anytime through the app.",
  autoRenewMessage:
    "Auto-renews every month. You can cancel anytime through the app.",
  activeLabel: "Auto-renewal is on",
  nextBilling: "Next billing",
  cancelCta: "Cancel auto-renew",
  cancelConfirm:
    "Stop automatic renewals? Your premium access will continue until the current period ends.",
  cancelConfirmDismiss: "Keep auto-renew",
  cancelConfirmCta: "Cancel auto-renew",
  cancelReasonLabel: "Reason for cancellation",
  cancelReasonPlaceholder: "Tell us why you're cancelling auto-renew",
  cancelReasonRequired: "Please select a cancellation reason.",
  cancelReasonOtherRequired: "Please enter a reason for Other.",
  cancelReasonOther: "Other",
  cancelSuccess: "Auto-renew cancelled.",
  accessUntil: "Your premium access will continue until",
  cancelFailed: "Could not cancel auto-renew. Please try again.",
  monthlyBadge: "Auto-renew available",
} as const;

export const SUBSCRIPTION_AUTO_PAY_CHECKBOX_UI = {
  wrap: "mt-4 rounded-lg border border-white/15 bg-white/5 px-4 py-3",
  row: "flex cursor-pointer items-start gap-3 text-left",
  checkbox:
    "mt-0.5 size-4 shrink-0 cursor-pointer accent-[var(--color-brand-primary)]",
  label: "text-sm font-semibold leading-snug text-white",
  hint: "mt-1.5 pl-7 text-xs font-medium leading-snug text-white/70",
} as const;

export const SUBSCRIPTION_CANCEL_REASONS = [
  "Too expensive",
  "Not using it enough",
  "Didn't find it useful",
  "Technical issues",
  "Switching to another service",
] as const;

export const SETTINGS_SUBSCRIPTIONS_COPY = {
  pageTitle: "Subscription",
  loadFailed: "Could not load subscription details.",
  plansFailed: "Could not load plans.",
  activeLabel: "Current plan",
  daysRemaining: "days remaining",
  daysLeft: "days left",
  tryPremium: "Try Premium Plan",
  subscribeCta: "Subscribe",
  upgradeCta: "Upgrade Plan",
  currentPlan: "Your Current Plan",
  memberPlanTitle: "Plan for {name}",
  memberNoPlan:
    "This family profile has no Premium plan yet. Subscribe for this profile to unlock full predictions.",
  planLabel: "Plan",
  recommended: "Recommended",
  processing: "Processing…",
  paymentFailed: "Payment failed. Please try again.",
  paymentSuccess: "Subscription activated. Enjoy premium features!",
  paymentSuccessDialogTitle: "Payment Successful",
  paymentSuccessDialogConfirm: "OK",
  paymentActivating: "Activating your premium plan…",
  activatingPending:
    "Payment received. Premium is activating — check Subscriptions in a moment.",
  activating:
    "Payment received. Activating your premium plan… refresh in a moment if this stays.",
  noPlans: "No plans available for your region.",
  premiumFeatures: "Premium unlocks daily, weekly, and yearly prediction notifications.",
  comparePlans: "Compare the plans",
  comparePro: "Pro",
  compareFree: "Free",
  planBenefitsTitle: "Included with this plan",
} as const;

/**
 * Intro offer pricing:
 * show MRP strike-off for INR monthly plan card in picker.
 */
export const SETTINGS_SUBSCRIPTION_MONTHLY_INR = {
  introPrice: 99,
  originalPrice: 199,
} as const;
