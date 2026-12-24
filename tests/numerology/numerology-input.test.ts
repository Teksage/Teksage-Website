import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  fillNumber,
  isoToDisplayDate,
  sanitizeNumerologyInput,
  todayIso,
  validateNumerologyDate,
} from "@/lib/numerology-input";

// Fixed "today" so the date helpers never depend on the machine clock.
const TODAY = new Date(2026, 11, 22);

// Only text written as a full date has its month and day checked. Other digit text is a plain number
// and is decided by the Java engine, so it must never be blocked here.
describe("sanitizeNumerologyInput — text the engine must receive unchanged", () => {
  const passThrough: [string, string][] = [
    ["41", "plain number"],
    ["500", "number above 108"],
    ["49-65", "separated digits (engine reads them as a number)"],
    ["4.9.6.5", "dotted digits"],
    ["17/10/1931", "dd/mm/yyyy"],
    ["17-10-1931", "dd-mm-yyyy"],
    ["17.10.1931", "dd.mm.yyyy"],
    ["1931-10-17", "yyyy-mm-dd"],
    ["12/05", "partial date"],
    ["22/12/2099", "future date"],
    ["W.V. PANNATH", "name with initials"],
  ];
  for (const [input, label] of passThrough) {
    it(`keeps ${label} (${JSON.stringify(input)})`, () => {
      assert.deepEqual(sanitizeNumerologyInput(input), { value: input, filtered: false });
    });
  }
});

describe("validateNumerologyDate — valid or not date-shaped (no error)", () => {
  const ok: [string, string][] = [
    ["", "empty box"],
    ["41", "plain number"],
    ["500", "number above 108"],
    ["49-65", "separated digits"],
    ["4.9.6.5", "dotted digits"],
    ["12/05", "partial date"],
    ["17/10/31", "two-digit year"],
    ["W.V. PANNATH", "name"],
    ["17/10/1931", "dd/mm/yyyy"],
    ["17-10-1931", "dd-mm-yyyy"],
    ["17.10.1931", "dd.mm.yyyy"],
    ["1931-10-17", "yyyy-mm-dd"],
    ["7/3/1990", "single-digit day and month"],
    ["29/02/2000", "leap day in a leap year"],
    ["31/12/1990", "31 December"],
    ["22/12/2099", "future date (not checked)"],
  ];
  for (const [input, label] of ok) {
    it(`accepts ${label} (${JSON.stringify(input)})`, () => {
      assert.equal(validateNumerologyDate(input), null);
    });
  }
});

describe("validateNumerologyDate — impossible dates", () => {
  const bad: [string, string, string][] = [
    ["24/13/2026", "month", "month 13 (the reported case)"],
    ["10/00/1990", "month", "month 00"],
    ["10/99/1990", "month", "month 99"],
    ["1990-13-10", "month", "month 13, yyyy-mm-dd"],
    ["00/10/1990", "day", "day 00"],
    ["32/01/1990", "day", "day 32"],
    ["31/02/1990", "day", "31 February"],
    ["31/04/1990", "day", "31 April"],
    ["31/06/1990", "day", "31 June"],
    ["30/02/2000", "day", "30 February in a leap year"],
    ["29/02/1900", "day", "29 February in a non-leap century year"],
    ["29/02/2023", "day", "29 February in a non-leap year"],
    ["1990-04-31", "day", "31 April, yyyy-mm-dd"],
  ];
  for (const [input, issue, label] of bad) {
    it(`rejects ${label} (${JSON.stringify(input)}) as "${issue}"`, () => {
      assert.equal(validateNumerologyDate(input), issue);
    });
  }

  it("reports the month before the day when both are wrong", () => {
    assert.equal(validateNumerologyDate("40/13/1990"), "month");
  });
});

describe("sanitizeNumerologyInput — filtering", () => {
  it("removes characters the backend rejects and reports it", () => {
    assert.deepEqual(sanitizeNumerologyInput("Arun<>!@"), { value: "Arun", filtered: true });
  });

  it("removes non-ASCII letters", () => {
    const result = sanitizeNumerologyInput("அருண்");
    assert.equal(result.value, "");
    assert.equal(result.filtered, true);
  });

  it("limits the text to 120 characters", () => {
    const result = sanitizeNumerologyInput("a".repeat(200));
    assert.equal(result.value.length, 120);
    assert.equal(result.filtered, true);
  });
});

describe("helpers", () => {
  it("fillNumber replaces the {number} placeholder", () => {
    assert.equal(fillNumber("Root {number}", 5), "Root 5");
  });

  it("isoToDisplayDate converts yyyy-mm-dd to dd/mm/yyyy", () => {
    assert.equal(isoToDisplayDate("1931-10-17"), "17/10/1931");
    assert.equal(isoToDisplayDate("not a date"), "");
  });

  it("todayIso formats the given day as yyyy-mm-dd", () => {
    assert.equal(todayIso(TODAY), "2026-12-22");
    assert.equal(todayIso(new Date(2026, 0, 5)), "2026-01-05");
  });
});
