import { HOME_DASHBOARD_SIDEBAR_ASSETS } from "@/lib/constants/home-dashboard-sidebar";
import { ROUTES } from "@/lib/constants/routes";

/** Book consultation — customers (`user_type` === `customer`). */
export const DESKTOP_SIDEBAR_BOOK_LINK = {
  href: ROUTES.consultation,
  labelKey: "bookConsultation" as const,
  icon: HOME_DASHBOARD_SIDEBAR_ASSETS.bookConsultation,
} as const;

/** Astrologer portal — replaces book link when `user_type` is not `customer`. */
export const DESKTOP_SIDEBAR_ASTROLOGER_PORTAL_LINK = {
  href: ROUTES.astrologer,
  labelKey: "astrologerPortal" as const,
  icon: HOME_DASHBOARD_SIDEBAR_ASSETS.astrologerPortal,
} as const;

export const DESKTOP_SIDEBAR_DAILY_PREDICTION_LINK = {
  href: ROUTES.predictionsDaily,
  labelKey: "dailyPredictions" as const,
  icon: HOME_DASHBOARD_SIDEBAR_ASSETS.dailyPredictions,
} as const;

export const DESKTOP_SIDEBAR_WEEKLY_PREDICTION_LINK = {
  href: ROUTES.predictionsWeekly,
  labelKey: "weeklyPredictions" as const,
  icon: HOME_DASHBOARD_SIDEBAR_ASSETS.weeklyPredictions,
} as const;

/** Love compatibility — formerly marriage match making. */
export const DESKTOP_SIDEBAR_LOVE_COMPATIBILITY_LINK = {
  href: ROUTES.matchmaking,
  labelKey: "loveCompatibility" as const,
  icon: HOME_DASHBOARD_SIDEBAR_ASSETS.loveCompatibility,
} as const;

export const DESKTOP_SIDEBAR_PANCHANG_LINK = {
  href: ROUTES.panchang,
  labelKey: "panchangam" as const,
  icon: HOME_DASHBOARD_SIDEBAR_ASSETS.panchang,
} as const;

export const DESKTOP_SIDEBAR_EVENT_PLANNER_LINK = {
  href: ROUTES.eventPlanner,
  labelKey: "eventPlanner" as const,
  icon: HOME_DASHBOARD_SIDEBAR_ASSETS.eventPlanner,
} as const;

export const DESKTOP_SIDEBAR_NUMEROLOGY_LINK = {
  href: ROUTES.numerology,
  labelKey: "numerology" as const,
  icon: HOME_DASHBOARD_SIDEBAR_ASSETS.numerology,
} as const;

export const DESKTOP_SIDEBAR_MARATHON_LINK = {
  href: ROUTES.expertHours,
  labelKey: "consultationMarathon" as const,
  icon: HOME_DASHBOARD_SIDEBAR_ASSETS.consultationMarathon,
} as const;

export const DESKTOP_SIDEBAR_SUBSCRIPTION_LINK = {
  href: ROUTES.settingsSubscriptions,
  labelKey: "subscriptions" as const,
  icon: HOME_DASHBOARD_SIDEBAR_ASSETS.subscriptions,
} as const;

/** Plain rows above AstroConnect Pro, in sidebar order. */
export const DESKTOP_SIDEBAR_PRIMARY_LINKS = [
  DESKTOP_SIDEBAR_DAILY_PREDICTION_LINK,
  DESKTOP_SIDEBAR_WEEKLY_PREDICTION_LINK,
  DESKTOP_SIDEBAR_EVENT_PLANNER_LINK,
  DESKTOP_SIDEBAR_NUMEROLOGY_LINK,
] as const;

/** Plain rows below AstroConnect Pro, in sidebar order. */
export const DESKTOP_SIDEBAR_SECONDARY_LINKS = [
  DESKTOP_SIDEBAR_LOVE_COMPATIBILITY_LINK,
  DESKTOP_SIDEBAR_PANCHANG_LINK,
  DESKTOP_SIDEBAR_SUBSCRIPTION_LINK,
] as const;
export const DESKTOP_SIDEBAR_AI_CHAT_HREF = ROUTES.home;
