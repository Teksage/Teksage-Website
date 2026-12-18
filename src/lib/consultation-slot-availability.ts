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

/** Short local date/time label, e.g. "Sat 21 Dec, 10:30 AM". */
export function formatConsultationNextAvailable(iso: string, locale: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale.replace(/_/g, "-"), {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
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
