"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useI18nConstants } from "@/hooks/useT";
import { AppHeader } from "@/components/common/AppHeader";
import { LoadingOverlay } from "@/components/common/LoadingOverlay";
import { SubscribePromptDialog } from "@/components/common/SubscribePromptDialog";
import { usePremiumAccess } from "@/hooks/usePremiumAccess";
import { DASHBOARD_ASSETS } from "@/lib/constants/assets";
import {
  PREDICTION_PREMIUM_GATE,
  PREDICTION_PREMIUM_GATE_UI,
} from "@/lib/constants/prediction-premium-gate";
import type {
  PredictionPremiumGateCheckProps,
  PredictionPremiumGateProps,
} from "@/types/ui/prediction-premium-gate";

function BenefitCheck({ className }: PredictionPremiumGateCheckProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <path
        d="M3.5 8.5 6.5 11.5 12.5 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PredictionPremiumGate({ children, onBack }: PredictionPremiumGateProps) {
  const PG = useI18nConstants(PREDICTION_PREMIUM_GATE);
  const { hasPremiumAccess, loading, planStatus } = usePremiumAccess();
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const isExpired = planStatus.trim().toLowerCase() === "expired";
  const UI = PREDICTION_PREMIUM_GATE_UI;

  if (loading) {
    return (
      <div className={UI.root}>
        <LoadingOverlay open />
      </div>
    );
  }

  if (!hasPremiumAccess) {
    return (
      <div className={UI.root}>
        <AppHeader
          title={isExpired ? PG.expiredTitle : PG.title}
          showBack
          onBackClick={onBack}
        />
        <div className={UI.body}>
          <div className={UI.card}>
            <span className={UI.badge}>
              <Image
                src={DASHBOARD_ASSETS.sidebarPremiumCrown}
                alt=""
                width={UI.crownSize}
                height={UI.crownSize}
                unoptimized
                className={UI.badgeIcon}
              />
              {PG.badge}
            </span>
            <div className={UI.iconWrap}>
              <Image
                src={DASHBOARD_ASSETS.sidebarPremiumCrown}
                alt=""
                width={UI.crownSize}
                height={UI.crownSize}
                unoptimized
              />
            </div>
            <h2 className={UI.title}>
              {isExpired ? PG.expiredTitle : PG.cardTitle}
            </h2>
            <p className={UI.description}>{PG.description}</p>
            <ul className={UI.benefits}>
              {PG.benefits.map((benefit) => (
                <li key={benefit} className={UI.benefitRow}>
                  <span className={UI.benefitCheck}>
                    <BenefitCheck className={UI.benefitCheckIcon} />
                  </span>
                  <span className={UI.benefitText}>{benefit}</span>
                </li>
              ))}
            </ul>
            <Button
              type="button"
              className={UI.cta}
              onClick={() => setSubscribeOpen(true)}
            >
              {PG.upgradeCta}
            </Button>
          </div>
        </div>
        <SubscribePromptDialog
          open={subscribeOpen}
          onClose={() => setSubscribeOpen(false)}
          planStatus={isExpired ? "expired" : "default"}
        />
      </div>
    );
  }

  return <>{children}</>;
}
