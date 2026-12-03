import { test, expect, renderTest } from "march/testing"
import { FilterStripLab } from "./FilterStripLab.tsx"

// Tests for FilterStripLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the list with its own names, picking a look, the strength slider hiding when no look is picked, and
// the locked state.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks.
// - renderTest(() => <FilterStripLab />): renders the component off screen and returns a screen driver `s`.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.find(text) returns the element that shows a text (or null); s.sees(text) is true when it is on screen.
// - s.get(selector): querySelector inside the rendered component.
// - expect(x).toBe(y), not.toBe(y)…: the assertions, as in Jest or Vitest.

// Proves the labels: the "original" item shows our text ("Hiçbiri"), the renamed look shows "Siyah beyaz", and the list
// is a listbox whose accessible name is our "Stiller".
test("Hiçbiri ve kendi adlar listede", async () => {
  const s = renderTest(() => <FilterStripLab />)
  expect(s.find("Hiçbiri")).not.toBe(null)
  expect(s.find("Siyah beyaz")).not.toBe(null)
  expect(s.get("[role=listbox]")?.getAttribute("aria-label")).toBe("Stiller")
})

// Proves picking: a click on a thumbnail writes its id into the bound value ("noir") and onChange counted one pick.
test("bir küçük resme basınca seçilir", async () => {
  const s = renderTest(() => <FilterStripLab />)
  await s.click("Siyah beyaz")
  expect(s.sees("seçili: noir")).toBe(true)
  expect(s.sees("seçim: 1")).toBe(true)
})

// Proves the slider rule: the strength slider ("Yoğunluk") is there while a look is picked, and goes away when
// "Hiçbiri" (no filter) is picked, because there is nothing to apply.
test("Hiçbiri seçilince güç kaydırıcısı gizlenir", async () => {
  const s = renderTest(() => <FilterStripLab />)
  expect(s.find("Yoğunluk")).not.toBe(null)
  await s.click("Hiçbiri")
  expect(s.find("Yoğunluk")).toBe(null)
})

// Proves the lock: with the switch on, a click on a thumbnail changes nothing and the pick stays "warm".
test("kilitliyken seçim değişmez", async () => {
  const s = renderTest(() => <FilterStripLab />)
  await s.click(s.find("Kilitle")!.closest("label")!.querySelector("[role=switch]")!)
  await s.click("Siyah beyaz")
  expect(s.sees("seçili: warm")).toBe(true)
})
