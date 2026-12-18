import type {
  ConsultationAstrologer,
  ConsultationSlotAvailability,
} from "@/types/consultation";

export function consultationSlotAvailability(
  astrologer: ConsultationAstrologer
): ConsultationSlotAvailability {
  const today = astrologer.today_open_slots;
  if (today == null) return "unknown";
  return today > 0 ? "today" : "none";
}

/** Stable sort: astrologers with open slots today come first, others keep their order. */
export function sortConsultationAstrologersByAvailability(
  rows: ConsultationAstrologer[]
): ConsultationAstrologer[] {
  const open: ConsultationAstrologer[] = [];
  const rest: ConsultationAstrologer[] = [];
  for (const row of rows) {
    (consultationSlotAvailability(row) === "today" ? open : rest).push(row);
  }
  return [...open, ...rest];
}
