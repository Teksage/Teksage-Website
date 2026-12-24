import { NUMEROLOGY_LAYOUT as L } from "@/lib/constants";
import type { NumerologyStatusBannerProps } from "@/types";
import { cn } from "@/lib/utils";

export function NumerologyStatusBanner({
  variant,
  message,
  actionLabel,
  onAction,
  className,
}: NumerologyStatusBannerProps) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(variant === "error" ? L.bannerError : L.bannerDirty, className)}
    >
      <span>{message}</span>
      <button type="button" className={L.bannerAction} onClick={onAction}>
        {actionLabel}
      </button>
    </div>
  );
}
