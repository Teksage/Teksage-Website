import type { ReactNode } from "react";

export interface ChatBannerProps {
  isLoggedIn: boolean;
  className?: string;
}

export type HomeFeatureTileTone = "light" | "dark";

export interface HomeFeatureTileProps {
  href: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  tone?: HomeFeatureTileTone;
  /** Soft rings behind the content, like the Daily Prediction card. */
  decorated?: boolean;
}

export interface EventPlannerCtaArrowProps {
  className?: string;
}

export interface EventPlannerCalendarIconProps {
  className?: string;
}

export interface ConsultationBannerProps {
  isLoggedIn?: boolean;
  isAstrologer?: boolean;
  /** Portal page: banner only, no CTA pill. */
  hideCta?: boolean;
  className?: string;
}

export interface MatchMakingCardProps {
  isLoggedIn: boolean;
  hasExistingMatch?: boolean;
  className?: string;
}

export interface PredictionCirclesProps {
  isLoggedIn: boolean;
  className?: string;
}

export interface DailyPredictionData {
  tharaBala?: string;
  chandraBala?: string;
}

export interface DailyPredictionCardProps {
  data?: DailyPredictionData;
  isLoading?: boolean;
  isLoggedIn: boolean;
  /** Set when dashboard prediction APIs failed. */
  fetchError?: string | null;
  currentDate: string;
  className?: string;
}

export interface HomeDashboardHeaderProps {
  greeting: string;
  isAuthenticated: boolean;
  unreadCount: number;
  className?: string;
}

export interface HomeDesktopHeaderProps {
  greeting: string;
  className?: string;
}

export interface HomeChatPanelProps {
  className?: string;
}
