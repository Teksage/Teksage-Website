/** Numerology feature copy and input rules — keep strings out of TSX. */

export const NUMEROLOGY_SCREEN = {
  headerTitle: "Numerology",
  heroSubtitle: "Check the Chaldean numerology of a name, date of birth or number.",
  inputLabel: "Name, date of birth or number",
  kindName: "Name",
  kindDobNumber: "Date of birth or number",
  pickDateLabel: "Pick a date",
  dateMonthError: "Month must be between 1 and 12.",
  dateDayError: "Enter a valid day for that month.",
  filterNotice:
    "Only English letters (A–Z), digits (0–9), spaces, '.', '-' and '/' are supported.",
  analyzeCta: "Analyze",
  analyzingCta: "Analyzing…",
  cancelCta: "Cancel",
  clearLabel: "Clear input",
  useChartName: "Use Chart Name",
  useChartDob: "Use Chart DOB",
  recentLabel: "Recent",
  dirtyMessage: "Input changed — press Analyze to update results.",
  revertCta: "Revert",
  retryCta: "Retry",
  emptyTitle: "Enter a name, date of birth or number",
  emptyDescription: "Press Analyze (or Enter) when ready, or try a sample:",
  noResultTitle: "Nothing to analyze",
  noResultDescription: "Add at least one English letter or a number above zero.",
  compoundLabel: "Compound number",
  rootLabel: "Root number",
  rulerLabel: "Planetary ruler",
  birthDayLabel: "Birth day number",
  destinyLabel: "Destiny number",
  wrappedNote: "Above 108 — read as compound {number}",
  overallChip: "Overall",
  rootShort: "Root {number}",
  breakdownTitle: "Letter breakdown",
  readingsTitle: "Readings",
  rulerReadingTitle: "Planetary ruler",
  compoundReadingTitle: "Compound number {number}",
  birthDayRulerTitle: "Birth day ruler",
  birthDayCompoundTitle: "Birth day number {number}",
  fallbackNotice: "Some readings are shown in English until translations are available.",
  loginTitle: "Sign in to use Numerology",
  loginDescription: "Use your email or mobile OTP on the login screen.",
  loginCta: "Go to login",
  premiumTitle: "Numerology is a premium feature",
  premiumDescription:
    "Subscribe to unlock name, date of birth and number analysis — same as the Teksage app.",
  errorRateLimit: "Too many requests. Please wait a minute and try again.",
  errorUnavailable: "Numerology service is unavailable right now. Your input was kept.",
  errorGeneric: "Something went wrong. Please try again.",
} as const;

/** Sample inputs (not translated — they are analyzer inputs). */
export const NUMEROLOGY_SAMPLES = [
  { label: "Teksage", value: "Teksage", kind: "name" },
  { label: "17/10/1931", value: "17/10/1931", kind: "dobNumber" },
  { label: "41", value: "41", kind: "dobNumber" },
  { label: "500", value: "500", kind: "dobNumber" },
] as const;

export const NUMEROLOGY_INPUT = {
  /** Format hints — not translated (brand name / date pattern). */
  placeholders: { name: "Teksage", dobNumber: "dd/mm/yyyy" },
  maxLength: 120,
  historyLimit: 5,
  cancelRevealMs: 2000,
  disallowedChars: /[^A-Za-z0-9\s.\-/]/g,
  /** Native date picker lower bound (yyyy-mm-dd). Only limits the picker, never typed text. */
  datePickerMin: "1900-01-01",
  /** A typed full date: dd/mm/yyyy (any of / - .) or yyyy-mm-dd. Other digit text is a plain number. */
  dateDmy: /^(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{4})$/,
  dateYmd: /^(\d{4})[/\-.](\d{1,2})[/\-.](\d{1,2})$/,
  isoDate: /^\d{4}-\d{2}-\d{2}$/,
  numberPlaceholder: "{number}",
  clearGlyph: "×",
  arrow: "→",
  starPrefix: "★",
  separator: "·",
} as const;

export const NUMEROLOGY_ALL_WORDS = -1;

/** Decorative digits orbiting the hero lotus (SVG viewBox 120×100). */
export const NUMEROLOGY_HERO_DIGITS = [
  { value: "1", x: 30, y: 30 },
  { value: "2", x: 44, y: 16 },
  { value: "3", x: 60, y: 10 },
  { value: "7", x: 76, y: 16 },
  { value: "9", x: 90, y: 30 },
  { value: "3", x: 20, y: 48 },
  { value: "9", x: 100, y: 48 },
].map((digit, index) => ({ ...digit, key: index }));
