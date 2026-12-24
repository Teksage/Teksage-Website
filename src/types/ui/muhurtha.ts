import type { MuhurthaDayResult, MuhurthaResult } from "@/types/muhurtha";

export interface MuhurthaPremiumGateProps {
  className?: string;
  /** Overrides the Event Planner copy so other premium features can reuse the gate. */
  title?: string;
  description?: string;
}

export interface MuhurthaFormViewProps {
  event: string;
  startDate: string;
  location: string;
  locationFull: string;
  locationError: string | null;
  dateError: string | null;
  onEventChange: (value: string) => void;
  onStartDateChange: (value: string) => void;
  onLocationChange: (selected: string, full: string) => void;
  onSubmit: () => void;
}

export interface MuhurthaResultsViewProps {
  result: MuhurthaResult;
}

export interface MuhurthaDayRowProps {
  day: MuhurthaDayResult;
}

export interface MuhurthaCardProps {
  className?: string;
}

export interface MuhurthaFeatureHeroProps {
  title: string;
  subtitle?: string;
}
