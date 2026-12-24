"use client";

import { useI18nConstants } from "@/hooks/useT";
import { HomeFeatureTile } from "@/components/home/HomeFeatureTile";
import { HOME_DASHBOARD, HOME_FEATURE_TILE, HOME_FEATURE_TILE_UI, ROUTES } from "@/lib/constants";

/** Home Numerology tile — mirrors Flutter `NumerologyHomeBanner` (mobile). */
export function NumerologyHomeTile() {
  const HD = useI18nConstants(HOME_DASHBOARD);
  return (
    <HomeFeatureTile
      href={ROUTES.numerology}
      title={HD.numerologyTileTitle}
      subtitle={HD.numerologyTileCta}
      tone="dark"
      decorated
      icon={<span className={HOME_FEATURE_TILE_UI.numberBadge}>{HOME_FEATURE_TILE.numerologyBadge}</span>}
    />
  );
}
