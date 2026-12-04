import { test, expect, renderTest } from "march/testing"
import { RecurrenceEditorLab } from "./RecurrenceEditorLab.tsx"

// Tests for RecurrenceEditorLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <RecurrenceEditorLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - Queries go through s.container, so they only see this test's copy of the Lab.
// - The Lab fixes the locale ("tr", then "en"), the start and the preview's first day, so the sentence and the dates
//   do not depend on the machine's language or today's date.

type Screen = ReturnType<typeof renderTest>
const q = (s: Screen, sel: string) => s.container.querySelector(sel)

// Proves the sentence and the preview: both come from the rule; our renderOccurrence draws the first date.
test("the sentence and the next dates come from the rule", () => {
  const s = renderTest(() => <RecurrenceEditorLab />)
  expect(q(s, ".lab-rrule .m-rrule-sentence")!.textContent).toBe("Her hafta Salı ve Perşembe")
  expect(q(s, ".lab-rrule .lab-date")!.textContent).toBe("1. 10.03 19:30")
  expect(s.text()).toContain("Sıradaki buluşmalar")
})

// Proves bind:value from outside: a new rule changes the sentence and the dates (the last Friday of March 2026 is
// the 27th).
test("a rule from outside changes the sentence and the dates", async () => {
  const s = renderTest(() => <RecurrenceEditorLab />)
  await s.click(q(s, ".lab-monthly")!)
  expect(q(s, ".lab-rrule .m-rrule-sentence")!.textContent).toBe("Her ayın son Cuma günü")
  expect(q(s, ".lab-rrule .m-rrule-date")!.getAttribute("data-date")).toBe("2026-03-27T19:30")
})

// Proves the end part: "After" (the second end option) writes COUNT=10 into the rule and onChange counts it.
test("choosing an end after N times writes COUNT and calls onChange", async () => {
  const s = renderTest(() => <RecurrenceEditorLab />)
  await s.click(s.container.querySelectorAll(".lab-rrule .m-rrule-end button")[1]!)
  expect(q(s, ".lab-log")!.textContent).toContain("COUNT=10")
  expect(q(s, ".lab-log")!.textContent).toContain("değişiklik: 1")
})

// Proves disabled and locale: locked, the preset radios are disabled; in English the sentence is English.
test("locked presets cannot be picked; the locale switches the sentence", async () => {
  const s = renderTest(() => <RecurrenceEditorLab />)
  await s.click(q(s, ".lab-lock")!)
  expect((q(s, ".lab-rrule .m-rrule-presets input") as HTMLInputElement).disabled).toBe(true)
  await s.click(q(s, ".lab-lang")!)
  expect(q(s, ".lab-rrule .m-rrule-sentence")!.textContent).toBe("Every week on Tuesday and Thursday")
})
