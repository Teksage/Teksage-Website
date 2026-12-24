"use client";

import { useI18nConstants } from "@/hooks/useT";
import { usePremiumAccess } from "@/hooks/usePremiumAccess";
import { useAuthStore } from "@/store/auth.store";
import { AppHeader } from "@/components/common/AppHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { LoadingOverlay } from "@/components/common/LoadingOverlay";
import { LoginPromptButton } from "@/components/common/LoginPromptButton";
import { MainTabViewportBackdrop } from "@/components/common/MainTabViewportBackdrop";
import { MuhurthaPremiumGate } from "@/components/muhurtha/MuhurthaPremiumGate";
import { NumerologyAnalyzer } from "@/components/numerology/NumerologyAnalyzer";
import { buttonVariants } from "@/components/ui/button";
import {
  MAIN_TAB_VIEWPORT_BACKDROP,
  NUMEROLOGY_LAYOUT as L,
  NUMEROLOGY_SCREEN,
  PAGE_SHELL,
  ROUTES,
} from "@/lib/constants";
import { SETTINGS_LAYOUT } from "@/lib/constants/settings-layout";
import { cn } from "@/lib/utils";

/** Mirrors the Event Planner gating: login → premium → analyzer. */
export function NumerologyPage() {
  const S = useI18nConstants(NUMEROLOGY_SCREEN);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { hasPremiumAccess, loading } = usePremiumAccess();
  const showPremiumGate = isAuthenticated && !loading && !hasPremiumAccess;
  const showAnalyzer = isAuthenticated && !loading && hasPremiumAccess;

  return (
    <div className={cn(PAGE_SHELL.column, SETTINGS_LAYOUT.pageRoot, L.pageRoot)}>
      <MainTabViewportBackdrop className={MAIN_TAB_VIEWPORT_BACKDROP.settings} />

      <AppHeader
        blend
        title={S.headerTitle}
        showNotification
        className={cn(PAGE_SHELL.contentLayer, SETTINGS_LAYOUT.headerChrome, "lg:hidden")}
      />

      <div
        className={cn(
          PAGE_SHELL.contentLayer,
          "flex min-h-0 flex-1 flex-col",
          showPremiumGate && "p-0"
        )}
      >
        {!isAuthenticated ? (
          <EmptyState
            title={S.loginTitle}
            description={S.loginDescription}
            action={
              <LoginPromptButton
                returnPath={ROUTES.numerology}
                redirectHomeOnClose
                className={cn(buttonVariants(), "rounded-full")}
              >
                {S.loginCta}
              </LoginPromptButton>
            }
          />
        ) : showPremiumGate ? (
          <MuhurthaPremiumGate title={S.premiumTitle} description={S.premiumDescription} />
        ) : showAnalyzer ? (
          <NumerologyAnalyzer />
        ) : null}
      </div>

      <LoadingOverlay open={Boolean(isAuthenticated && loading)} />
    </div>
  );
}
