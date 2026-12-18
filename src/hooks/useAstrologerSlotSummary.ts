"use client";

import { useEffect, useState } from "react";
import { fetchAstrologerSlotSummary } from "@/lib/services/astrologer-slot-summary";
import type { AstroSlotSummary } from "@/types/astrologer-portal";

export function useAstrologerSlotSummary() {
  const [data, setData] = useState<AstroSlotSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAstrologerSlotSummary()
      .then((summary) => {
        if (!cancelled) setData(summary);
      })
      .catch(() => {
        if (!cancelled) setError("load");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, isLoading, error };
}
