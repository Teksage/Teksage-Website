/** POST /api/prediction/numerology — snake_case wire contract (Spec B). */

export type NumerologyMode = "EMPTY" | "NAME" | "DOB" | "NUMBER";


/** Which input box the user picked: a name, or a date of birth / number. */
/** Problem found in a typed date (see `validateNumerologyDate`). */
export type NumerologyDateIssue = "month" | "day";

export type NumerologyInputKind = "name" | "dobNumber";

export type NumerologyVerdict = "AUSPICIOUS" | "MIXED" | "INAUSPICIOUS";

export interface NumerologyLetter {
  character: string;
  value: number;
}

export interface NumerologyWordBreakdown {
  token: string;
  letters: NumerologyLetter[];
  compound_sum: number;
  root_number: number;
  ruler: string | null;
  ruler_en: string | null;
  verdict: NumerologyVerdict | null;
  verdict_label: string | null;
  ruler_key: string | null;
  compound_key: string | null;
  compound_reading: string | null;
}

export interface NumerologyResult {
  mode: NumerologyMode;
  language: string;
  language_fallback: boolean;
  compound_sum: number;
  root_number: number;
  planetary_ruler: string | null;
  planetary_ruler_en: string | null;
  verdict: NumerologyVerdict | null;
  verdict_label: string | null;
  ruler_key: string | null;
  compound_key: string | null;
  wrapped_compound_number: number | null;
  wrapped_compound_key: string | null;
  ruler_reading: string | null;
  compound_reading: string | null;
  birth_day_number: number | null;
  birth_day_root: number | null;
  birth_day_ruler: string | null;
  birth_day_ruler_en: string | null;
  birth_day_ruler_key: string | null;
  birth_day_compound_key: string | null;
  birth_day_ruler_reading: string | null;
  birth_day_compound_reading: string | null;
  word_breakdowns: NumerologyWordBreakdown[];
}

export type NumerologyErrorKind =
  | "validation"
  | "premium"
  | "rateLimit"
  | "unavailable"
  | "generic";

export interface NumerologyHistoryItem {
  input: string;
  result: NumerologyResult;
  /** App language version the result was fetched in (readings are localized). */
  languageVersion: number;
}

/** `-1` = overall total; otherwise index into `word_breakdowns`. */
export type NumerologyWordSelection = number;
