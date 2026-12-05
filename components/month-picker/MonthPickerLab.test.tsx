// Tests for MonthPickerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <MonthPickerLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.click(element or text) presses it like a user and waits for the view; s.press(key, element) sends a key.
// - The Lab pins the clock (15 June 2026) and the locale, so the grid is the same on any machine.
// - Cells carry their value in data-value ("2026-03"); the inline picker has the Lab's class `lab-inline`.
// To adapt them: copy one test, change the cell you press or the text you expect.
import { test, expect, renderTest } from "march/testing"
import { MonthPickerLab } from "./MonthPickerLab.tsx"

type Screen = ReturnType<typeof renderTest>
const cell = (s: Screen, v: string) => s.container.querySelector(`.lab-inline [data-value="${v}"]`) as HTMLElement

// A press on a month writes "YYYY-MM" through bind:value and calls onPick.
test("bir aya basmak değeri yazar", async () => {
  const s = renderTest(() => <MonthPickerLab />)
  expect(cell(s, "2026-03").getAttribute("aria-selected")).toBe("true")
  await s.click(cell(s, "2026-05"))
  expect(s.sees("Ay: 2026-05")).toBe(true)
  expect(s.sees("son olay: seçildi 2026-05")).toBe(true)
})

// isDisabled blocks August; the current month (from the fixed clock) wears aria-current.
test("kapalı ay seçilmez, bu ay işaretli", async () => {
  const s = renderTest(() => <MonthPickerLab />)
  expect(cell(s, "2026-08").getAttribute("aria-disabled")).toBe("true")
  await s.click(cell(s, "2026-08"))
  expect(s.sees("Ay: 2026-03")).toBe(true)
  expect(cell(s, "2026-06").getAttribute("aria-current")).toBe("date")
})

// The keyboard: PageDown shows the next year; our own arrow labels name the buttons.
test("PageDown sonraki yılı gösterir", async () => {
  const s = renderTest(() => <MonthPickerLab />)
  const grid = s.container.querySelector(".lab-inline [role=grid]") as HTMLElement
  await s.press("PageDown", grid)
  expect(s.container.querySelector(".lab-inline .m-mpk-title")?.textContent).toBe("2027")
  expect(s.container.querySelector(".lab-inline .m-mpk-prev")?.getAttribute("aria-label")).toBe("Geçen yıl")
})

// The field picker shows our own format and switches to the year view.
test("alan kendi biçimini gösterir", async () => {
  const s = renderTest(() => <MonthPickerLab />)
  expect(s.container.querySelector(".lab-field .m-tpf-text")?.textContent).toBe("2026 mali yılı")
  await s.click("Kilitle")
  expect((s.container.querySelector(".lab-field button") as HTMLButtonElement).disabled).toBe(true)
})
