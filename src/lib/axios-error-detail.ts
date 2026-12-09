import axios from "axios";

export function getAxiosErrorDetail(err: unknown): string | null {
  if (!axios.isAxiosError(err)) {
    return err instanceof Error ? err.message : null;
  }
  const detail = err.response?.data?.detail;
  if (typeof detail === "string" && detail.trim()) return detail;
  if (Array.isArray(detail) && detail[0]?.msg) return String(detail[0].msg);
  return err.message || null;
}
