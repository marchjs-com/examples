import { test, expect, renderTest } from "march/testing"
import { SeatPickerLab } from "./SeatPickerLab.tsx"

// Tests for SeatPickerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SeatPickerLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - Queries go through s.container, so they only see this test's copy of the Lab.
// - Each seat is an SVG element with role="option" and data-id ("B-5"); aria-selected and aria-disabled say its state.
// - The plan has one keyboard stop: the first picked seat. s.press(key, seat) sends a key there; the picker moves its
//   own focus with the arrows.

type Screen = ReturnType<typeof renderTest>
const q = (s: Screen, sel: string) => s.container.querySelector(sel)
const seat = (s: Screen, id: string) => q(s, `.lab-seats [data-id="${id}"]`)!

// Proves the starting state: the value is painted, our summary counts it with our price text, and isDisabled blocks.
test("the starting pick is painted and counted by our summary", () => {
  const s = renderTest(() => <SeatPickerLab />)
  expect(seat(s, "B-5").getAttribute("role")).toBe("option")
  expect(seat(s, "B-5").getAttribute("aria-selected")).toBe("true")
  expect(q(s, ".lab-total")!.textContent).toBe("1 koltuk · 400 ₺")
  expect(seat(s, "C-10").getAttribute("aria-disabled")).toBe("true")
})

// Proves live status: when someone else takes a picked seat it turns taken and leaves the pick (onChange follows).
test("a seat taken live leaves the pick", async () => {
  const s = renderTest(() => <SeatPickerLab />)
  await s.click(q(s, ".lab-take")!)
  expect(seat(s, "B-5").getAttribute("class")).toContain("is-taken")
  expect(q(s, ".lab-total")!.textContent).toBe("0 koltuk · 0 ₺")
})

// Proves the keyboard and announce: ArrowRight moves to the next seat in the row, Enter picks it, the total adds up
// and our announce handler gets the spoken message with our "seçildi" word.
test("keyboard: ArrowRight and Enter pick the next seat", async () => {
  const s = renderTest(() => <SeatPickerLab />)
  await s.press("ArrowRight", seat(s, "B-5"))
  await s.press("Enter", seat(s, "B-6"))
  expect(seat(s, "B-6").getAttribute("aria-selected")).toBe("true")
  expect(q(s, ".lab-total")!.textContent).toBe("2 koltuk · 800 ₺")
  expect(q(s, ".lab-log")!.textContent).toContain("seçildi")
})

// Proves disabled: while locked, Enter does not change the pick.
test("locked, the pick does not change", async () => {
  const s = renderTest(() => <SeatPickerLab />)
  await s.click(q(s, ".lab-lock")!)
  await s.press("Enter", seat(s, "B-5"))
  expect(seat(s, "B-5").getAttribute("aria-selected")).toBe("true")
  expect(q(s, ".lab-total")!.textContent).toBe("1 koltuk · 400 ₺")
})
