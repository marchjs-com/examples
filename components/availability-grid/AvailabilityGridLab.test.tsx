import { test, expect, renderTest } from "march/testing"
import { AvailabilityGridLab } from "./AvailabilityGridLab.tsx"

// Tests for AvailabilityGridLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <AvailabilityGridLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - Queries go through s.container, so they only see this test's copy of the Lab.
// - Cells are found by their index (data-cell): row by row, left to right. In a grid of 2 days, cell 0 is the first
//   day's first time, cell 1 the second day's first time, cell 2 the first day's second time, and so on.
// - s.press(key, element) sends a key to an element; the grid listens on its role="grid" element.

type Screen = ReturnType<typeof renderTest>
const q = (s: Screen, sel: string) => s.container.querySelector(sel)

// Proves paint mode: the value shows on the cells (aria-selected and our word), Space toggles the cursor cell and
// onChange counts it, and a disabled grid ignores the key.
test("paint: the value is on the cells, Space toggles, locked does nothing", async () => {
  const s = renderTest(() => <AvailabilityGridLab />)
  const grid = q(s, ".lab-paint [role=grid]")!
  expect(q(s, '.lab-paint [data-cell="0"]')!.getAttribute("aria-selected")).toBe("true")
  expect(q(s, '.lab-paint [data-cell="0"]')!.getAttribute("aria-label")).toContain("Boş")
  await s.press(" ", grid)
  expect(q(s, '.lab-paint [data-cell="0"]')!.getAttribute("aria-selected")).toBe("false")
  expect(q(s, ".lab-changes")!.textContent).toBe("Değişiklik: 1")
  await s.click(q(s, ".lab-lock")!)
  await s.press(" ", grid)
  expect(q(s, ".lab-changes")!.textContent).toBe("Değişiklik: 1")
})

// Proves group mode: each cell counts the people free, the best run glows, and our `details` panel lists the names.
test("group: heat per cell, the best run glows, our details panel", () => {
  const s = renderTest(() => <AvailabilityGridLab />)
  // Monday 9:30 (cell 2): only Ada. Monday 10:00 (cell 4): Ada and Bora.
  expect(q(s, '.lab-group [data-cell="2"]')!.getAttribute("data-free")).toBe("1")
  expect(q(s, '.lab-group [data-cell="4"]')!.getAttribute("data-free")).toBe("2")
  expect(s.container.querySelectorAll(".lab-group .m-ag-glow").length).toBe(1)
  expect(q(s, ".lab-who")!.textContent).toBe("Ada, Bora")
})

// Proves book mode: renderSlot draws the first cell, a full slot is disabled, and a click books, calls onBook and
// marks the slot as picked.
test("book: own slot text, a full slot is disabled, a click books", async () => {
  const s = renderTest(() => <AvailabilityGridLab />)
  expect(q(s, '.lab-book [data-cell="0"] .m-ag-cap')!.textContent).toBe("2/3")
  // Tuesday 10:00 (cell 5) is slot "b", which is full.
  expect(q(s, '.lab-book [data-cell="5"]')!.getAttribute("aria-disabled")).toBe("true")
  await s.click(q(s, '.lab-book [data-cell="0"]')!)
  expect(q(s, ".lab-booked")!.textContent).toBe("a")
  expect(q(s, '.lab-book [data-cell="0"] .m-ag-cap')!.textContent).toBe("✓")
})
