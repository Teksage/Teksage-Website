import { PROFILE_FIELD_UI as FU } from "@/lib/constants/profile-details";
import { cn } from "@/lib/utils";

type FamilyRequiredLabelProps = {
  children: string;
  className?: string;
};

/** Field label with a red required asterisk. */
export function FamilyRequiredLabel({
  children,
  className,
}: FamilyRequiredLabelProps) {
  return (
    <span className={cn(className)}>
      {children}
      <span className={FU.labelRequired}> *</span>
    </span>
  );
}
