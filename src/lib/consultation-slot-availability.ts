import type {
  ConsultationAstrologer,
  ConsultationSlotAvailability,
} from "@/types/consultation";

export function consultationSlotAvailability(
  astrologer: ConsultationAstrologer
): ConsultationSlotAvailability {
  const today = astrologer.today_open_slots;
  if (today == null) return "unknown";
  if (today > 0) return "today";
  return astrologer.next_available_at ? "later" : "none";
}

/** Stable sort: astrologers with no open slots move to the end, others keep their order. */
export function sortConsultationAstrologersByAvailability(
  rows: ConsultationAstrologer[]
): ConsultationAstrologer[] {
  const open: ConsultationAstrologer[] = [];
  const closed: ConsultationAstrologer[] = [];
  for (const row of rows) {
    (consultationSlotAvailability(row) === "none" ? closed : open).push(row);
  }
  return [...open, ...closed];
}

export function formatConsultationNextAvailable(iso: string, locale: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const bcp47 = locale.replace(/_/g, "-");
  return new Intl.DateTimeFormat(bcp47, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}
