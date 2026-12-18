import { http } from "@/lib/services/http";
import { API_ENDPOINTS } from "@/lib/constants/api";
import type { AstroSlotSummary } from "@/types/astrologer-portal";

export async function fetchAstrologerSlotSummary(): Promise<AstroSlotSummary> {
  const res = await http.get<{ data?: Partial<AstroSlotSummary> }>(
    API_ENDPOINTS.astrologerSlotsSummary
  );
  const row = res.data?.data ?? {};
  return {
    today_open_slots: Number(row.today_open_slots ?? 0),
    today_booked_slots: Number(row.today_booked_slots ?? 0),
    next_available_at: row.next_available_at ?? null,
  };
}
