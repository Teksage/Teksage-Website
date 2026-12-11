import { TYPO } from "@/lib/constants/typography";

export const FAMILY_COPY = {
  family: "Family",
  primary: "Primary",
  addMember: "Add family member",
  membersTitle: "Family members",
  premiumRequired: "Active Premium is required to add a family member.",
  actionFailed: "Something went wrong. Please try again.",
  subscribeToUse:
    "Subscribe to Premium to use this feature.",
  premiumBadge: "PREMIUM",
  premiumGateTitle: "Family profiles are a Premium feature",
  premiumGateBody:
    "Add up to 3 family members, book consultations for them, and switch profiles from Home.",
  premiumBenefitProfiles: "Create profiles for parents, spouse, or children",
  premiumBenefitConsult: "Book consultations and Ask for each member",
  premiumBenefitSwitch: "Switch active profile from the Home header",
  viewSubscriptions: "View subscriptions",
  upgradeCta: "Upgrade to Premium",
  emptyTitle: "No family members yet",
  emptyBody:
    "Add a family member to book for them and switch profiles from Home.",
  maxReached: "Maximum 3 family members reached",
  inviteTitle: "Send calendar invite to",
  useMyEmail: "Use my email",
  enterOtherEmail: "Enter another email",
  inviteEmail: "Invite email",
  inviteHint:
    "Used only for this booking. Not saved on the family member profile.",
  switchProfile: "Switch profile",
  currentlyViewing: "Currently viewing",
  accountOwner: "Account owner",
  switchingProfile: "Switching profile...",
  switchingTo: "Switching to {name}...",
  firstName: "First name",
  lastName: "Last name",
  relationship: "Relationship to you",
  dateOfBirth: "Date of birth",
  timeOfBirth: "Time of birth",
  placeOfBirth: "Place of birth",
  preferredLocation: "Current Location",
  currentLocation: "Current Location",
  currentLocationRequired: "Current location is required",
  saveMember: "Save member",
  saveMemberBusy: "Save member...",
  editMember: "Edit family member",
  memberAdded: "Family member added successfully",
  memberUpdated: "Family member details updated successfully",
  memberRemoved: "Family member removed successfully",
  editAction: "Edit",
  cancel: "Cancel",
  removeMember: "Remove",
  removeConfirmTitle: "Remove family member?",
  removeConfirmBody:
    "Are you sure you want to remove {name}? If they have an active Premium plan, it will also be removed.",
  removeConfirmCta: "Remove",
  birthEditLocked: "Birth details can only be edited once.",
  manageFamily: "Manage family",
  emptyMembers: "No family members yet. Add one to switch profiles from Home.",
  familySettingsSubtitle: "Add and manage family profiles for consultations and Ask.",
  selectRelationship: "Select a relationship.",
  primaryOnlyTitle: "Switch to your own profile to use this",
  primaryOnlyBody:
    "You are viewing {name}'s profile. Account settings can only be changed from your own profile.",
  primaryOnlySwitch: "Switch to {name}",
} as const;

/** Settings / header entries hidden while a family member chip is active. */
export const PRIMARY_ONLY_SETTINGS_LINK_IDS = [
  "whatsapp-updates",
  "family",
  "change-contact",
  "refer-earn",
] as const;

export const FAMILY_LIMITS = {
  maxActive: 3,
} as const;

/** Dispatched after family member create/delete so chip strips refresh. */
export const FAMILY_MEMBERS_CHANGED_EVENT = "teksage:family-members-changed";

/** Dispatched when the active Primary/family chip changes. */
export const FAMILY_ACTIVE_PROFILE_CHANGED_EVENT =
  "teksage:family-active-profile-changed";

export const FAMILY_CHIP_UI = {
  row: "flex flex-wrap items-center gap-2",
  chip: `${TYPO.sizeSm} ${TYPO.weightMedium} inline-flex max-w-[9rem] items-center gap-1 truncate rounded-full border border-neutral-300 bg-white px-3 py-1 text-[var(--color-brand-black)] transition-colors hover:bg-black/[0.03]`,
  chipActive:
    "border-[var(--color-brand-green)] bg-[var(--color-brand-green)]/10 text-[var(--color-brand-green)]",
  badge:
    "ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-medium text-white",
  addChip: `${TYPO.sizeSm} inline-flex items-center rounded-full border border-dashed border-neutral-300 px-3 py-1 text-neutral-600 hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)]`,
  strip: "flex w-full flex-col gap-1.5 border-b border-neutral-200/90 px-4 py-2",
  stripLabel: `${TYPO.sizeXs} ${TYPO.weightMedium} text-neutral-500`,
} as const;

/** Add-member form — Marathon layout, normal-weight answers (labels stay bold). */
export const FAMILY_GATE_UI = {
  panel:
    "overflow-hidden rounded-2xl border border-[color-mix(in_srgb,var(--color-brand-primary)_22%,transparent)] bg-white shadow-[0_8px_28px_rgb(16_177_0_/_0.08)]",
  hero:
    "relative flex flex-col gap-4 bg-[linear-gradient(160deg,color-mix(in_srgb,var(--color-home-screen-mint)_88%,white)_0%,white_72%)] px-5 py-6 sm:px-7 sm:py-8",
  badge:
    `${TYPO.sizeXs} ${TYPO.weightBold} inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--color-brand-primary)] px-2.5 py-1 tracking-[0.04em] text-white`,
  badgeIcon: "size-3.5 brightness-0 invert",
  title: `${TYPO.h3Bold} max-w-xl text-[var(--color-brand-black)]`,
  body: `${TYPO.chatBubble} mt-2 max-w-xl text-black/55`,
  benefits: "mt-4 flex flex-col gap-2.5",
  benefitRow: "flex items-start gap-2.5",
  benefitDot:
    "mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--color-brand-primary)]",
  benefitText: `${TYPO.sizeSm} text-[var(--color-brand-black)]/80`,
  ctaRow: "mt-6 flex flex-wrap items-center gap-3",
  cta: `inline-flex h-11 items-center justify-center rounded-full !bg-[var(--color-brand-primary)] px-6 !text-white shadow-[0_6px_16px_rgb(16_177_0_/_0.28)] hover:brightness-105 ${TYPO.chatBubble}`,
  secondaryLink: `${TYPO.sizeSm} ${TYPO.weightSemibold} text-[var(--color-brand-primary)] underline-offset-2 hover:underline`,
  emptyPanel:
    "flex flex-col items-start gap-4 rounded-2xl border border-dashed border-[var(--color-brand-primary)]/25 bg-[color-mix(in_srgb,var(--color-home-screen-mint)_35%,white)] px-5 py-6 sm:px-6",
  emptyIconWrap:
    "flex size-12 items-center justify-center rounded-2xl bg-white ring-1 ring-[var(--color-brand-primary)]/15",
  emptyIcon: "size-6 object-contain",
  emptyTitle: `${TYPO.h3Bold} text-[var(--color-brand-black)]`,
  emptyBody: `${TYPO.chatBubble} mt-1 max-w-lg text-black/55`,
  list: "grid gap-3 sm:grid-cols-1",
  memberCard:
    "flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_4px_18px_rgb(0_0_0_/_0.05)] transition-shadow hover:shadow-[0_8px_24px_rgb(16_177_0_/_0.1)]",
  memberAvatar:
    "flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--color-home-screen-mint)_70%,white)] text-[var(--color-brand-primary)]",
  memberAvatarText: `${TYPO.weightBold} text-base`,
  memberBody: "min-w-0 flex-1",
  memberName: `${TYPO.weightSemibold} truncate text-[var(--color-brand-black)]`,
  memberMeta: `${TYPO.sizeXs} mt-0.5 text-black/50`,
  memberActions: "flex shrink-0 items-center gap-1.5",
  iconBtn:
    "inline-flex size-9 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[var(--color-brand-black)] transition-colors hover:border-[var(--color-brand-primary)]/35 hover:bg-[color-mix(in_srgb,var(--color-home-screen-mint)_45%,white)]",
  iconBtnDanger:
    "inline-flex size-9 items-center justify-center rounded-full border border-black/[0.08] bg-white text-black/55 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600",
  headerRow: "mb-4 flex flex-wrap items-center justify-between gap-3",
  headerTitle: `${TYPO.weightSemibold} text-[var(--color-brand-black)]`,
} as const;

export const FAMILY_FORM_UI = {
  field: `h-11 w-full min-w-0 rounded-xl border border-black/10 bg-white px-3 shadow-none outline-none placeholder:font-normal placeholder:text-black/35 focus-visible:border-[var(--color-brand-primary)] focus-visible:ring-0 ${TYPO.sizeBodySm} ${TYPO.weightRegular} font-normal text-[var(--color-brand-black)]`,
  select: `h-11 w-full rounded-xl border border-black/10 bg-white px-3 shadow-none outline-none focus-visible:border-[var(--color-brand-primary)] focus-visible:ring-0 ${TYPO.sizeBodySm} ${TYPO.weightRegular} font-normal text-[var(--color-brand-black)]`,
  actions: "col-span-2 mt-2 flex w-full flex-row flex-nowrap items-center justify-end gap-2",
  cancelBtn: "h-10 w-fit shrink-0 px-4",
  saveBtn: `h-10 w-fit shrink-0 rounded-full !bg-[var(--color-brand-primary)] px-5 !text-white shadow-[0_6px_16px_rgb(16_177_0_/_0.28)] hover:brightness-105 ${TYPO.chatBubble}`,
} as const;

export const FAMILY_INVITE_UI = {
  wrap: "mt-4 space-y-2 rounded-xl border border-neutral-200 bg-neutral-50/80 p-3",
  title: `${TYPO.sizeSm} ${TYPO.weightSemibold} text-[var(--color-brand-black)]`,
  hint: `${TYPO.sizeXs} text-neutral-500`,
  options: "flex flex-wrap gap-2",
  option: `${TYPO.sizeSm} rounded-full border border-neutral-300 bg-white px-3 py-1.5 transition-colors hover:border-[#10B100]/60`,
  optionActive:
    "border-[#10B100] bg-[#10B100]/10 font-semibold text-[#0b7d00]",
  input:
    "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#10B100]",
} as const;
