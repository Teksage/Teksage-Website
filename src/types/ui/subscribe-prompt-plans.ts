import type { SubscriptionPlan } from "@/types/settings";

export type SubscribePromptPlansState = {
  plans: SubscriptionPlan[];
  loading: boolean;
  selectedId: number | null;
  setSelectedId: (planId: number | null) => void;
  recommendedId: number | null;
  relatedProfileId: number | null;
};
