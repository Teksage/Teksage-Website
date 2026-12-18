"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18nConstants } from "@/hooks/useT";
import { FAMILY_COPY, FAMILY_GATE_UI } from "@/lib/constants/family-ui";
import { DASHBOARD_ASSETS } from "@/lib/constants/assets";
import { ROUTES } from "@/lib/constants/routes";

export function FamilyPremiumGate() {
  const copy = useI18nConstants(FAMILY_COPY);
  const ui = FAMILY_GATE_UI;
  const benefits = [
    copy.premiumBenefitProfiles,
    copy.premiumBenefitConsult,
    copy.premiumBenefitSwitch,
  ] as const;

  return (
    <div className={ui.panel}>
      <div className={ui.hero}>
        <span className={ui.badge}>
          <Image
            src={DASHBOARD_ASSETS.sidebarPremiumCrown}
            alt=""
            width={14}
            height={14}
            unoptimized
            className={ui.badgeIcon}
          />
          {copy.premiumBadge}
        </span>
        <div>
          <h2 className={ui.title}>{copy.premiumGateTitle}</h2>
          <p className={ui.body}>{copy.premiumGateBody}</p>
        </div>
        <ul className={ui.benefits}>
          {benefits.map((text) => (
            <li key={text} className={ui.benefitRow}>
              <span className={ui.benefitDot} aria-hidden />
              <span className={ui.benefitText}>{text}</span>
            </li>
          ))}
        </ul>
        <div className={ui.ctaRow}>
          <Link href={ROUTES.settingsSubscriptions} className={ui.cta}>
            {copy.upgradeCta}
          </Link>
        </div>
      </div>
    </div>
  );
}
