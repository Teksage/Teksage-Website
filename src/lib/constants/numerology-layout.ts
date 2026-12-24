import { SETTINGS_LAYOUT } from "@/lib/constants/settings-layout";
import { TYPO } from "@/lib/constants/typography";

const ink = "text-[var(--color-numerology-ink)]";

const card =
  "rounded-3xl border border-white/80 bg-white shadow-[0_4px_24px_rgb(16_177_0_/_0.08)]";

const pill =
  "inline-flex min-h-9 items-center rounded-full border border-neutral-200 bg-white px-4 text-sm font-medium text-[var(--color-brand-black)]/80 transition-colors hover:border-[var(--color-brand-primary)] hover:text-[var(--color-brand-primary)] disabled:cursor-not-allowed disabled:opacity-50";

const banner = `${TYPO.bodySm} flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3 font-medium ring-1`;

const iconCircle =
  "inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--color-numerology-icon-bg)] text-[var(--color-brand-primary)]";

export const NUMEROLOGY_LAYOUT = {
  pageRoot: "flex flex-col",
  main: "relative z-10 mx-auto grid w-full max-w-2xl flex-1 content-start gap-4 px-4 pb-28 pt-4 lg:my-6 lg:max-w-6xl lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-6 lg:px-8 lg:pb-10 xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]",
  intro: `${SETTINGS_LAYOUT.pageIntro} lg:col-span-full`,
  sideCol: "flex min-w-0 flex-col gap-4 lg:sticky lg:top-20 lg:self-start",
  card: `${card} p-5 lg:p-6`,
  form: "flex flex-col gap-4",
  labelRow: "flex items-center gap-3",
  labelIcon: `${iconCircle} size-11`,
  icon: "size-5",
  iconSm: "size-4",
  label: `${TYPO.bodySemibold} text-[var(--color-brand-black)]`,
  radioRow: "flex flex-wrap gap-x-3 gap-y-2",
  radio: `${TYPO.labelSemibold} inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 text-[var(--color-brand-black)]/75 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--color-brand-primary)] has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50`,
  radioActive:
    "border-[var(--color-brand-primary)] bg-[var(--color-numerology-icon-bg)] text-[var(--color-numerology-ink)]",
  radioDot:
    "inline-flex size-4 shrink-0 items-center justify-center rounded-full border-2 border-neutral-300 bg-white",
  radioDotOn:
    "border-[var(--color-brand-primary)] after:size-2 after:rounded-full after:bg-[var(--color-brand-primary)] after:content-['']",
  inputError: `${TYPO.errorSemibold} text-[var(--color-muhurtha-unsuitable-text)]`,
  filterNotice: `${TYPO.hintSm} text-[var(--color-numerology-mixed-text)]`,
  inputRow: "flex flex-col gap-3 sm:flex-row sm:items-center",
  inputWrap: "relative min-w-0 flex-1",
  input: "h-12 rounded-xl pr-11 text-base font-semibold",
  calendarBtn:
    "absolute right-10 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--color-brand-primary)] hover:bg-black/5 disabled:opacity-40",
  datePickerNative: "pointer-events-none absolute bottom-0 left-0 h-0 w-0 opacity-0",
  inputWithCalendar: "pr-20",
  clearBtn:
    "absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-lg text-[var(--color-brand-black)]/50 hover:bg-black/5 disabled:opacity-40",
  actions: "flex items-center gap-2",
  analyzeBtn: "h-12 min-w-[8.5rem] flex-1 gap-2 rounded-full text-base font-semibold shadow-md sm:flex-none",
  cancelBtn: "h-12 rounded-full",
  pillRow: "flex flex-wrap gap-2",
  pill,
  historyRow: "flex flex-wrap items-center gap-2 border-t border-neutral-200 pt-4",
  historyLabel: `${TYPO.labelSemibold} mr-1 inline-flex items-center gap-1.5 text-[var(--color-brand-black)]/70`,
  bannerDirty: `${banner} bg-[var(--color-numerology-mixed-bg)] text-[var(--color-numerology-mixed-text)] ring-[var(--color-numerology-mixed-ring)]`,
  bannerError: `${banner} bg-[var(--color-muhurtha-unsuitable-bg)] text-[var(--color-muhurtha-unsuitable-text)] ring-[var(--color-muhurtha-unsuitable-ring)]`,
  bannerAction:
    "rounded-lg border border-current px-3 py-1 text-xs font-semibold transition-opacity hover:opacity-80",
  results: "flex min-w-0 flex-col gap-4 transition-opacity lg:gap-5",
  resultsDirty: "pointer-events-none select-none opacity-40",
  resultsLoading: "pointer-events-none opacity-60",
  emptyCard: `${card} flex flex-col items-center gap-3 p-8 text-center`,
  emptyArt: "h-20 w-24 text-[var(--color-brand-primary)]",
  emptyTitle: `${TYPO.h3Bold} ${ink}`,
  emptyDescription: `${TYPO.bodySm} max-w-md text-[var(--color-brand-black)]/70`,
  summaryGrid: "grid grid-cols-3 divide-x divide-neutral-200",
  summaryGridDob: "grid grid-cols-2 divide-x divide-neutral-200",
  stat: "flex min-w-0 flex-col items-center gap-1 px-1.5 text-center sm:gap-1.5 sm:px-3 sm:py-2",
  statIcon: `${iconCircle} mb-1 size-9 sm:size-12`,
  statIconSvg: "size-5 sm:size-6",
  statLabel: `${TYPO.badgeMicro} min-h-6 uppercase leading-tight tracking-wide text-[var(--color-brand-black)]/65 sm:min-h-0 sm:text-xs lg:text-sm`,
  statValue: `${TYPO.h3Bold} break-words font-extrabold leading-tight ${ink} sm:text-3xl lg:text-4xl`,
  statSub: `${TYPO.caption} font-medium text-[var(--color-brand-black)]/60 sm:text-sm`,
  sectionTitle: `${TYPO.labelSemibold} mb-4 inline-flex items-center gap-2 font-bold uppercase tracking-wide ${ink}`,
  chipGrid: "mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2",
  chip: "relative flex cursor-pointer flex-col gap-1 overflow-hidden rounded-2xl border-2 border-[var(--color-numerology-tile-ring)] bg-[var(--color-numerology-tile-bg)] px-4 py-3 text-left transition-colors hover:border-[var(--color-brand-primary)]",
  chipActive: "border-[var(--color-brand-primary)] bg-[var(--color-numerology-icon-bg)]",
  chipTitle: `${TYPO.bodyBold} flex flex-wrap items-center gap-2 ${ink} lg:text-md`,
  chipStar: "size-4 text-[var(--color-brand-primary)]",
  chipSub: `${TYPO.hintSm} text-[var(--color-brand-black)]/60`,
  chipArt: "pointer-events-none absolute -bottom-2 right-2 h-12 w-14 text-[var(--color-brand-primary)] opacity-15",
  lettersWrap: "flex flex-col gap-3",
  wordGroup: "flex flex-wrap items-center gap-2",
  letterBox:
    "inline-flex size-12 flex-col items-center justify-center rounded-xl border border-neutral-200 bg-white leading-tight shadow-sm lg:size-14",
  letterChar: `${TYPO.bodyBold} ${ink} lg:text-md`,
  letterValue: `${TYPO.labelSemibold} text-[var(--color-brand-primary)]`,
  wordSum: `${TYPO.bodyBold} ml-1 rounded-full bg-[var(--color-numerology-icon-bg)] px-4 py-2.5 ${ink} lg:text-lg`,
  readingList: "flex flex-col gap-3 lg:gap-4",
  readingCard: "rounded-2xl bg-[var(--color-numerology-tile-bg)] p-4 ring-1 ring-[var(--color-numerology-tile-ring)] lg:p-5",
  readingHead: "mb-2 flex flex-wrap items-center justify-between gap-2",
  readingTitle: `${TYPO.bodyBold} ${ink} lg:text-md`,
  readingBody: `${TYPO.body} ${TYPO.leadingRelaxed} max-w-prose text-[var(--color-brand-black)]/85 lg:text-md`,
  fallbackNotice: `${TYPO.hintSm} text-[var(--color-brand-black)]/55`,
  badge: `${TYPO.caption} inline-flex items-center rounded-full px-3 py-1 font-bold lg:text-sm`,
  badgeAuspicious:
    "bg-[var(--color-muhurtha-suitable-bg)] text-[var(--color-muhurtha-suitable-text)]",
  badgeMixed: "bg-[var(--color-numerology-mixed-bg)] text-[var(--color-numerology-mixed-text)]",
  badgeInauspicious:
    "bg-[var(--color-muhurtha-unsuitable-bg)] text-[var(--color-muhurtha-unsuitable-text)]",
} as const;
