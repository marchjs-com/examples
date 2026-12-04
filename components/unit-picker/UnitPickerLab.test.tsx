// Tests for UnitPickerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <UnitPickerLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.get / s.all find elements, s.type(element, text) types, s.click(element) clicks like a user and waits for the
//   view to update.
// - The rows of a picker are the OptionList's rows (.m-option-list-row): one per unit, checked when picked.
import { test, expect, renderTest } from "march/testing"
import { UnitPickerLab } from "./UnitPickerLab.tsx"

const q = (s: ReturnType<typeof renderTest>, sel: string) => s.get(sel) as HTMLElement | null
const rows = (s: ReturnType<typeof renderTest>, sel: string) => s.all(`${sel} .m-option-list-row`) as HTMLElement[]

// Proves the helpers and the inline list: metric lengths only (4), our labels, a pick writes the value and onPick.
test("helpers; the inline list: metric lengths, our labels, a pick", async () => {
  const s = renderTest(() => <UnitPickerLab />)
  expect(q(s, ".lab-facts")!.textContent).toBe("1.609344 · lb · imperial")
  expect(q(s, ".lab-inline")!.getAttribute("aria-label")).toBe("Distance unit")
  expect(rows(s, ".lab-inline").length).toBe(4)
  const metre = rows(s, ".lab-inline").find((r) => r.textContent!.includes("m") && r.textContent!.includes("Met"))!
  await s.click(metre)
  expect(s.sees("picked: m · value: m")).toBe(true)
})

// Proves the search: typing a symbol leaves the matching unit first.
test("the search finds a unit by its symbol", async () => {
  const s = renderTest(() => <UnitPickerLab />)
  await s.type(q(s, ".lab-inline .m-unitpick-search input")!, "mm")
  expect(rows(s, ".lab-inline")[0]!.textContent).toContain("mm")
})

// Proves the button (symbol, converted amount, our name), our own units and the currency picker.
test("the button converts the amount; our units; currencies with the amount", () => {
  const s = renderTest(() => <UnitPickerLab />)
  const btn = q(s, ".lab-button .m-unitpick-trigger") ?? q(s, ".m-unitpick-trigger")!
  expect(btn.getAttribute("aria-label")).toBe("Unit of the distance")
  expect(btn.querySelector(".m-unitpick-sign")!.textContent).toBe("km")
  expect(btn.querySelector(".m-unitpick-amount")!.textContent).toContain("mi")
  expect(rows(s, ".lab-own").some((r) => r.textContent!.includes("bardak"))).toBe(true)
  expect(rows(s, ".lab-cur").length).toBe(3)
  expect(q(s, ".lab-cur")!.getAttribute("aria-label")).toBe("Currency")
})
