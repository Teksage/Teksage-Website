import { isAxiosError, isCancel } from "axios";
import { API_ENDPOINTS } from "@/lib/constants";
import { http } from "@/lib/services/http";
import type { NumerologyErrorKind, NumerologyResult } from "@/types";

export class NumerologyApiError extends Error {
  constructor(
    public readonly kind: NumerologyErrorKind,
    message: string | null
  ) {
    super(message ?? kind);
    this.name = "NumerologyApiError";
  }
}

function detailMessage(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const detail = (data as { detail?: unknown }).detail;
  if (typeof detail === "string") return detail;
  if (detail && typeof detail === "object") {
    const inner = (detail as { detail?: unknown }).detail;
    if (typeof inner === "string") return inner;
  }
  return null;
}

function toNumerologyError(error: unknown): NumerologyApiError {
  if (!isAxiosError(error)) return new NumerologyApiError("generic", null);
  const status = error.response?.status;
  const message = detailMessage(error.response?.data);
  if (status === 400) return new NumerologyApiError("validation", message);
  if (status === 403) return new NumerologyApiError("premium", message);
  if (status === 429) return new NumerologyApiError("rateLimit", null);
  if (status === 502 || status === 503 || status === 504 || !error.response) {
    return new NumerologyApiError("unavailable", null);
  }
  return new NumerologyApiError("generic", null);
}

/** One explicit submission → one POST. Never call per keystroke (backend: 30 uncached/min). */
export async function analyzeNumerology(
  input: string,
  signal?: AbortSignal
): Promise<NumerologyResult> {
  try {
    const { data } = await http.post<NumerologyResult>(
      API_ENDPOINTS.numerology,
      { input },
      { signal }
    );
    return data;
  } catch (error) {
    if (isCancel(error)) throw error;
    throw toNumerologyError(error);
  }
}

export function isNumerologyCancel(error: unknown): boolean {
  return isCancel(error);
}
