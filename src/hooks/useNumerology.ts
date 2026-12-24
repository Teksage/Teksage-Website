"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useT } from "@/hooks/useT";
import { NUMEROLOGY_ALL_WORDS, NUMEROLOGY_INPUT } from "@/lib/constants";
import { sanitizeNumerologyInput, validateNumerologyDate } from "@/lib/numerology-input";
import {
  analyzeNumerology,
  isNumerologyCancel,
  NumerologyApiError,
} from "@/lib/services/numerology";
import type {
  NumerologyDateIssue,
  NumerologyErrorKind,
  NumerologyHistoryItem,
  NumerologyInputKind,
  NumerologyResult,
  NumerologyWordSelection,
} from "@/types";

/**
 * Numerology analyzer state. The backend is called only on explicit submit
 * (Analyze / Enter / sample / quick-fill) — never on change.
 */
export function useNumerology() {
  const { languageVersion } = useT();
  const [draft, setDraft] = useState("");
  const [kind, setKind] = useState<NumerologyInputKind>("name");
  const [submitted, setSubmitted] = useState("");
  const [submittedKind, setSubmittedKind] = useState<NumerologyInputKind>("name");
  const [data, setData] = useState<NumerologyResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showCancel, setShowCancel] = useState(false);
  const [error, setError] = useState<{ kind: NumerologyErrorKind; message: string | null } | null>(
    null
  );
  const [inputIssue, setInputIssue] = useState<NumerologyDateIssue | null>(null);
  const [filterNotice, setFilterNotice] = useState(false);
  const [history, setHistory] = useState<NumerologyHistoryItem[]>([]);
  const [selected, setSelected] = useState<NumerologyWordSelection>(NUMEROLOGY_ALL_WORDS);
  const [dataLanguage, setDataLanguage] = useState(languageVersion);
  const abortRef = useRef<AbortController | null>(null);
  const cancelTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finishRequest = useCallback(() => {
    if (cancelTimerRef.current) clearTimeout(cancelTimerRef.current);
    abortRef.current = null;
    setIsLoading(false);
    setShowCancel(false);
  }, []);

  const runAnalyze = useCallback(
    async (text: string, textKind: NumerologyInputKind) => {
      const payload = text.trim();
      if (!payload || abortRef.current) return;
      const issue = textKind === "dobNumber" ? validateNumerologyDate(payload) : null;
      setInputIssue(issue);
      if (issue) return;
      const controller = new AbortController();
      abortRef.current = controller;
      setIsLoading(true);
      setError(null);
      cancelTimerRef.current = setTimeout(() => setShowCancel(true), NUMEROLOGY_INPUT.cancelRevealMs);
      try {
        const result = await analyzeNumerology(payload, controller.signal);
        setSubmitted(payload);
        setSubmittedKind(textKind);
        setData(result);
        setDataLanguage(languageVersion);
        setSelected(NUMEROLOGY_ALL_WORDS);
        if (result.mode !== "EMPTY") {
          const item = { input: payload, result, languageVersion };
          setHistory((prev) =>
            [item, ...prev.filter((h) => h.input !== payload)].slice(
              0,
              NUMEROLOGY_INPUT.historyLimit
            )
          );
        }
      } catch (err) {
        if (!isNumerologyCancel(err)) {
          const apiError = err instanceof NumerologyApiError ? err : null;
          setError({ kind: apiError?.kind ?? "generic", message: apiError?.message ?? null });
        }
      } finally {
        finishRequest();
      }
    },
    [finishRequest, languageVersion]
  );

  const changeDraft = useCallback((raw: string) => {
    const { value, filtered } = sanitizeNumerologyInput(raw);
    setFilterNotice(filtered);
    setDraft(value);
    setError(null);
    setInputIssue(null);
  }, []);

  const submit = useCallback(() => void runAnalyze(draft, kind), [draft, kind, runAnalyze]);

  /** Switching the box clears the text so the new placeholder (and format) is obvious. */
  const changeKind = useCallback((next: NumerologyInputKind) => {
    if (abortRef.current) return;
    setKind(next);
    setDraft("");
    setFilterNotice(false);
    setError(null);
    setInputIssue(null);
  }, []);

  const analyzeValue = useCallback(
    (value: string, valueKind: NumerologyInputKind) => {
      if (abortRef.current) return;
      const { value: clean } = sanitizeNumerologyInput(value);
      setKind(valueKind);
      setDraft(clean);
      setFilterNotice(false);
      void runAnalyze(clean, valueKind);
    },
    [runAnalyze]
  );

  /** Puts a value in the box without calling the API. */
  const fillValue = useCallback((value: string, valueKind: NumerologyInputKind) => {
    if (abortRef.current) return;
    setKind(valueKind);
    setDraft(sanitizeNumerologyInput(value).value);
    setFilterNotice(false);
    setError(null);
    setInputIssue(null);
  }, []);

  const cancel = useCallback(() => abortRef.current?.abort(), []);

  const revert = useCallback(() => {
    setKind(submittedKind);
    setDraft(submitted);
    setError(null);
    setInputIssue(null);
  }, [submitted, submittedKind]);

  const clear = useCallback(() => {
    if (abortRef.current) return;
    setDraft("");
    setSubmitted("");
    setData(null);
    setError(null);
    setInputIssue(null);
    setFilterNotice(false);
    setSelected(NUMEROLOGY_ALL_WORDS);
  }, []);

  const selectHistory = useCallback((item: NumerologyHistoryItem) => {
    if (abortRef.current) return;
    const itemKind: NumerologyInputKind = item.result.mode === "NAME" ? "name" : "dobNumber";
    setKind(itemKind);
    setSubmittedKind(itemKind);
    setDraft(item.input);
    setSubmitted(item.input);
    setData(item.result);
    setDataLanguage(item.languageVersion);
    setError(null);
    setInputIssue(null);
    setSelected(NUMEROLOGY_ALL_WORDS);
  }, []);

  useEffect(() => () => abortRef.current?.abort(), []);

  const languageChanged = Boolean(data) && dataLanguage !== languageVersion;

  return {
    draft,
    kind,
    data,
    isLoading,
    showCancel,
    error,
    inputIssue,
    filterNotice,
    history: history.filter((item) => item.languageVersion === languageVersion),
    selected,
    isDirty:
      Boolean(data) &&
      (draft.trim() !== submitted || kind !== submittedKind || languageChanged),
    changeKind,
    changeDraft,
    submit,
    analyzeValue,
    fillValue,
    cancel,
    revert,
    clear,
    selectHistory,
    setSelected,
  };
}
