"use client";

import { useRef } from "react";
import { CalendarIcon } from "@/components/numerology/NumerologyIcons";
import { NUMEROLOGY_INPUT, NUMEROLOGY_LAYOUT as L } from "@/lib/constants";
import { isoToDisplayDate, todayIso } from "@/lib/numerology-input";
import type { NumerologyDatePickerProps } from "@/types";

/**
 * Calendar button for the date-of-birth box. Uses the browser's native date picker
 * (always a real date, never in the future) and hands back `dd/mm/yyyy`.
 */
export function NumerologyDatePicker({ label, disabled, onPick }: NumerologyDatePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const open = () => {
    const input = inputRef.current;
    if (!input) return;
    if (typeof input.showPicker === "function") input.showPicker();
    else input.click();
  };

  return (
    <>
      <button
        type="button"
        aria-label={label}
        title={label}
        className={L.calendarBtn}
        disabled={disabled}
        onClick={open}
      >
        <CalendarIcon className={L.iconSm} />
      </button>
      <input
        ref={inputRef}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        min={NUMEROLOGY_INPUT.datePickerMin}
        max={todayIso()}
        className={L.datePickerNative}
        onChange={(event) => {
          const display = isoToDisplayDate(event.target.value);
          if (display) onPick(display);
          event.target.value = "";
        }}
      />
    </>
  );
}
