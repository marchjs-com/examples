// Tests for WeekPickerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <WeekPickerLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.click(element or text) presses it like a user and waits for the view.
// - The Lab pins the clock (10 June 2026), the first day (Monday) and the locale, so the weeks are the same anywhere.
// - Day cells carry their date in data-date ("2026-06-18"); the inline calendar has the Lab's class `lab-inline`.
// To adapt them: copy one test, change the day you press or the week you expect.
import { test, expect, renderTest } from "march/testing"
import { WeekPickerLab } from "./WeekPickerLab.tsx"

type Screen = ReturnType<typeof renderTest>
const day = (s: Screen, iso: string) => s.container.querySelector(`.lab-inline [data-date="${iso}"]`) as HTMLElement

// A press on any day of a row picks that whole week.
test("bir güne basmak haftasını seçer", async () => {
  const s = renderTest(() => <WeekPickerLab />)
  await s.click(day(s, "2026-06-18"))
  expect(s.sees("Hafta: 2026-W25")).toBe(true)
  expect(s.sees("son olay: seçildi 2026-W25")).toBe(true)
})

// The chosen week is one band: its seven days are selected or in range.
test("seçili hafta tek bant", () => {
  const s = renderTest(() => <WeekPickerLab />)
  const band = s.container.querySelectorAll('.lab-inline .m-cal-day[aria-selected="true"], .lab-inline .m-cal-day.m-cal-range')
  expect(band.length).toBe(7)
})

// isDisabled locks week 26: its days cannot be picked.
test("kilitli hafta seçilmez", async () => {
  const s = renderTest(() => <WeekPickerLab />)
  expect(day(s, "2026-06-24").getAttribute("aria-disabled")).toBe("true")
  await s.click(day(s, "2026-06-24"))
  expect(s.sees("Hafta: 2026-W24")).toBe(true)
})

// The week-number column follows weekNumbers; the field shows our placeholder and locks with disabled.
test("numara sütunu ve alan", async () => {
  const s = renderTest(() => <WeekPickerLab />)
  expect(s.container.querySelectorAll(".lab-inline .m-wkp-num").length).toBe(6)
  await s.click("Numaraları gizle")
  expect(s.container.querySelectorAll(".lab-inline .m-wkp-num").length).toBe(0)
  expect(s.container.querySelector(".lab-field .m-tpf-text")?.textContent).toBe("Bir hafta seçin")
  await s.click("Kilitle")
  expect((s.container.querySelector(".lab-field button") as HTMLButtonElement).disabled).toBe(true)
})
