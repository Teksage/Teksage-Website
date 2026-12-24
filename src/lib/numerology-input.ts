import { NUMEROLOGY_INPUT } from "@/lib/constants/numerology-screen";
import type { NumerologyDateIssue } from "@/types";

/** Strip characters the backend rejects; returns the cleaned text and whether anything was removed. */
export function sanitizeNumerologyInput(raw: string): { value: string; filtered: boolean } {
  const value = raw.replace(NUMEROLOGY_INPUT.disallowedChars, "").slice(0, NUMEROLOGY_INPUT.maxLength);
  return { value, filtered: value !== raw };
}

export function fillNumber(template: string, value: number | string): string {
  return template.replace(NUMEROLOGY_INPUT.numberPlaceholder, String(value));
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/**
 * Checks the month and day of text that is written as a full date (dd/mm/yyyy or yyyy-mm-dd), so
 * `24/13/2026` or `31/02/1990` are caught before they are read as three separate numbers.
 * Anything else (`49-65`, `500`, a partial date) is not date-shaped and goes to the engine as is.
 */
export function validateNumerologyDate(raw: string): NumerologyDateIssue | null {
  const text = raw.trim();
  const dmy = NUMEROLOGY_INPUT.dateDmy.exec(text);
  const ymd = dmy ? null : NUMEROLOGY_INPUT.dateYmd.exec(text);
  if (!dmy && !ymd) return null;

  const [day, month, year] = dmy ? [+dmy[1], +dmy[2], +dmy[3]] : [+ymd![3], +ymd![2], +ymd![1]];
  if (month < 1 || month > 12) return "month";
  return day < 1 || day > daysInMonth(year, month) ? "day" : null;
}

/** `yyyy-mm-dd` (native date input) → `dd/mm/yyyy`. */
export function isoToDisplayDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  return year && month && day ? `${day}/${month}/${year}` : "";
}

/** Latest selectable date (today) as `yyyy-mm-dd` for the native picker. */
export function todayIso(today: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
}
