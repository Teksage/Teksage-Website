"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { SettingsSubpageHeader } from "@/components/settings/SettingsSubpageHeader";
import { SubscriptionCurrentPlanCard } from "@/components/settings/SubscriptionCurrentPlanCard";
import { SubscriptionAutoPayManage } from "@/components/settings/SubscriptionAutoPayManage";
import { SubscriptionAutoPayToggle } from "@/components/settings/SubscriptionAutoPayToggle";
import { SubscriptionPlanBenefits } from "@/components/settings/SubscriptionPlanBenefits";
import { SubscriptionPlanPicker } from "@/components/settings/SubscriptionPlanPicker";
import { SETTINGS_PAGE_ASSETS } from "@/lib/constants/assets";
import { SETTINGS_UI } from "@/lib/constants/settings-ui";
import { useActiveProfileDisplay } from "@/hooks/useActiveProfileDisplay";
import { useConsultationCurrency } from "@/hooks/useConsultationCurrency";
import { useSubscriptionPage } from "@/hooks/useSubscriptionPage";
import { getActiveProfileMeta } from "@/lib/active-profile";
import { ROUTES } from "@/lib/constants/routes";
import { SUBSCRIPTION_AUTO_PAY_DEFAULT_ENABLED } from "@/lib/constants/settings-subscriptions";
import { isAutoPayEligiblePlan } from "@/lib/subscription-auto-pay";
import { writeSubscriptionCheckout } from "@/lib/subscription-checkout-session";
import { PageLoadingCenter } from "@/components/common/Loader";
import { cn } from "@/lib/utils";

type SettingsSubscriptionsViewProps = { onBack: () => void };

export function SettingsSubscriptionsView({ onBack }: SettingsSubscriptionsViewProps) {
  const router = useRouter();
  const currency = useConsultationCurrency();
  const active = useActiveProfileDisplay();
  const memberMeta = getActiveProfileMeta();
  const relatedProfileId =
    active.isFamilyActive && memberMeta?.relatedProfileId
      ? memberMeta.relatedProfileId
      : null;
  const {
    SUB,
    isPremium,
    currentPrice,
    tenureValue,
    tenureUnit,
    daysLeft,
    progress,
    pickerPlans,
    recommendedId,
    selectedId,
    setSelectedId,
    selectedPlan,
    showUpgradeBtn,
    loading,
    error,
    planPrice,
    planOriginalPrice,
    isAutoPayActive,
    nextBillingDate,
    cancelAutoPay,
    activatingPremium,
  } = useSubscriptionPage(currency, relatedProfileId);
  const autoPayEligible =
    selectedPlan != null && isAutoPayEligiblePlan(selectedPlan.planId, currency);
  const [autoPayEnabled, setAutoPayEnabled] = useState(
    SUBSCRIPTION_AUTO_PAY_DEFAULT_ENABLED
  );

  function onUpgrade() {
    if (!selectedPlan) return;
    writeSubscriptionCheckout({
      planId: selectedPlan.planId,
      currency,
      autoPay: autoPayEligible && autoPayEnabled,
      relatedProfileId,
    });
    router.push(ROUTES.settingsSubscriptionPayment);
  }

  const symbol = currency === "INR" ? "\u20b9" : "$";

  if (loading) {
    return (
      <div className="relative z-10 min-h-[40vh] bg-black">
        <PageLoadingCenter />
      </div>
    );
  }

  return (
    <div className={SETTINGS_UI.subscriptionPageShell}>
      <Image
        src={SETTINGS_PAGE_ASSETS.subscriptionBg}
        alt=""
        width={800}
        height={400}
        unoptimized
        className={SETTINGS_UI.subscriptionBg}
      />
      <div className={SETTINGS_UI.subscriptionHeroScrim} aria-hidden />
      <SettingsSubpageHeader
        title={SUB.pageTitle}
        onBack={onBack}
        variant="dark"
        className="bg-transparent"
      />
      <div className={SETTINGS_UI.subscriptionScroll}>
        <div
          className={cn(
            SETTINGS_UI.subscriptionContent,
            showUpgradeBtn && SETTINGS_UI.subscriptionContentAboveFooter
          )}
        >
          {!isPremium ? (
            <div className="mb-5 flex flex-col items-center">
              <Image
                src={SETTINGS_PAGE_ASSETS.subscriptionPro}
                alt=""
                width={120}
                height={120}
                unoptimized
                className="h-auto w-[7rem]"
              />
              <p className={cn(SETTINGS_UI.subscriptionTryPremiumTitle, "mt-3")}>
                {active.isFamilyActive
                  ? SUB.memberPlanTitle.replace("{name}", active.displayName)
                  : SUB.tryPremium}
              </p>
              {active.isFamilyActive ? (
                <p className="mt-2 max-w-sm text-center text-sm text-white/70">
                  {SUB.memberNoPlan}
                </p>
              ) : null}
            </div>
          ) : null}
          {isPremium ? (
            <>
              <SubscriptionCurrentPlanCard
                title={
                  active.isFamilyActive
                    ? SUB.memberPlanTitle.replace("{name}", active.displayName)
                    : undefined
                }
                symbol={symbol}
                price={currentPrice}
                tenureValue={tenureValue}
                tenureUnit={tenureUnit}
                daysLeft={daysLeft}
                progress={progress}
              />
              {isAutoPayActive ? (
                <SubscriptionAutoPayManage
                  nextBillingDate={nextBillingDate}
                  onCancel={cancelAutoPay}
                />
              ) : null}
            </>
          ) : null}
          <SubscriptionPlanPicker
            plans={pickerPlans}
            selectedId={selectedId}
            recommendedId={recommendedId}
            symbol={symbol}
            priceOf={planPrice}
            originalPriceOf={planOriginalPrice}
            onSelect={setSelectedId}
          />
          <SubscriptionPlanBenefits
            selectedPlan={selectedPlan}
            isPremium={isPremium}
          />
          {autoPayEligible && showUpgradeBtn ? (
            <SubscriptionAutoPayToggle
              enabled={autoPayEnabled}
              onChange={setAutoPayEnabled}
            />
          ) : null}
          {activatingPremium && !isPremium ? (
            <p className="mt-3 rounded-lg bg-white/10 px-3 py-2 text-center text-sm text-white/90">
              {SUB.activating}
            </p>
          ) : null}
          {error ? <p className="mt-3 text-sm text-red-400">{error}</p> : null}
        </div>
      </div>
      {showUpgradeBtn ? (
        <div className={SETTINGS_UI.subscriptionFooter}>
          <button
            type="button"
            className={SETTINGS_UI.subscriptionPrimaryBtn}
            onClick={onUpgrade}
          >
            {isPremium ? SUB.upgradeCta : SUB.subscribeCta}
          </button>
        </div>
      ) : null}
    </div>
  );
}
