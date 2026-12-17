import type { ReactNode } from "react";

export interface PredictionPremiumGateProps {
  children: ReactNode;
  onBack?: () => void;
}

export interface PredictionPremiumGateCheckProps {
  className?: string;
}
