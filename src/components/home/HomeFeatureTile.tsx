"use client";

import { AuthGatedLink } from "@/components/common/AuthGatedLink";
import { HOME_FEATURE_TILE_UI as T } from "@/lib/constants";
import type { HomeFeatureTileProps } from "@/types";

/** Half-width home tile — mirrors Flutter `HomeFeatureTile`. */
export function HomeFeatureTile({
  href,
  title,
  subtitle,
  icon,
  tone = "light",
  decorated = false,
}: HomeFeatureTileProps) {
  return (
    <AuthGatedLink href={href} returnPath={href} redirectHomeOnClose className={T.link}>
      <div className={T.shell[tone]}>
        {decorated ? (
          <>
            <span className={T.ringTop} aria-hidden />
            <span className={T.ringBottom} aria-hidden />
          </>
        ) : null}
        <div className={T.topRow}>
          <span className={T.iconBox} aria-hidden>
            {icon}
          </span>
          <span className={T.arrow[tone]} aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" className={T.arrowSvg}>
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        <div className={T.copy}>
          <p className={T.title[tone]}>{title}</p>
          <span className={T.subtitle[tone]}>{subtitle}</span>
        </div>
      </div>
    </AuthGatedLink>
  );
}
