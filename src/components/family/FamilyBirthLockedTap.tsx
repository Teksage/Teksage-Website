"use client";

import type { ReactNode } from "react";

type Props = {
  locked: boolean;
  onLockedTap: () => void;
  children: ReactNode;
  className?: string;
};

/** Catch taps on disabled birth fields so we can explain the one-edit rule. */
export function FamilyBirthLockedTap({
  locked,
  onLockedTap,
  children,
  className,
}: Props) {
  if (!locked) return <>{children}</>;
  return (
    <div className={className ?? "relative"}>
      {children}
      <button
        type="button"
        aria-label="Birth details locked"
        className="absolute inset-0 z-[1] cursor-not-allowed rounded-[inherit] bg-transparent"
        onClick={onLockedTap}
      />
    </div>
  );
}
