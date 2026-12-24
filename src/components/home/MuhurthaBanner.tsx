"use client";

import { useI18nConstants } from "@/hooks/useT";
import { EventPlannerCalendarIcon } from "@/components/home/EventPlannerCalendarIcon";
import { HomeFeatureTile } from "@/components/home/HomeFeatureTile";
import { HOME_DASHBOARD, HOME_FEATURE_TILE_UI, ROUTES } from "@/lib/constants";

/** Home Event Planner tile — mirrors Flutter `EventPlannerHomeBanner` (mobile). */
export function MuhurthaBanner() {
  const HD = useI18nConstants(HOME_DASHBOARD);
  return (
    <HomeFeatureTile
      href={ROUTES.eventPlanner}
      title={HD.eventPlannerBannerTitle}
      subtitle={HD.eventPlannerBannerCta}
      icon={<EventPlannerCalendarIcon className={HOME_FEATURE_TILE_UI.calendarIcon} />}
    />
  );
}
