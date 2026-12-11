"use client";

import { useEffect, useState } from "react";
import { getActiveCustomerId } from "@/lib/active-profile";
import { FAMILY_ACTIVE_PROFILE_CHANGED_EVENT } from "@/lib/constants/family-ui";

/** Reactive `customers.customer_id` for the active chip (0 = Primary). */
export function useActiveCustomerId(): number {
  const [activeCustomerId, setActiveCustomerId] = useState(0);

  useEffect(() => {
    function sync() {
      setActiveCustomerId(getActiveCustomerId());
    }
    sync();
    window.addEventListener(FAMILY_ACTIVE_PROFILE_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(FAMILY_ACTIVE_PROFILE_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return activeCustomerId;
}
