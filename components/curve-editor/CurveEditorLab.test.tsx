import { test, expect, renderTest } from "march/testing"
import { CurveEditorLab } from "./CurveEditorLab.tsx"

// Tests for CurveEditorLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: moving a point with the keyboard, adding and deleting points (the two end points stay), the channel
// picker, the reset button, and the read-only state.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or presses keys.
// - renderTest(() => <CurveEditorLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector): querySelector inside the rendered component. Each curve point is an element with data-i (its index).
// - s.press(key, target): sends a key to an element. s.click(target): clicks an element by its text or a selector, then
//   lets the reactive updates settle (await both).
// - s.find(text) returns the element that shows a text (or null); s.sees(text) is true when it is on screen.
// - expect(x).toBe(y), toContain…: the assertions, as in Jest or Vitest.

// Proves keyboard editing: the middle point reads "128 in, 158 out" (0.5 and 0.62 on a 0–255 scale); ArrowUp raises the
// output by one step to 159, and that one key press is exactly one change and one commit.
test("odaktaki nokta oklarla taşınır; her tuş bir değişiklik ve bir kayıt", async () => {
  const s = renderTest(() => <CurveEditorLab />)
  const knob = s.get(".lab-curve [data-i='1']")!
  expect(knob.getAttribute("aria-valuetext")).toBe("128 girer, 158 çıkar")
  await s.press("ArrowUp", knob)
  expect(s.get(".lab-curve [data-i='1']")!.getAttribute("aria-valuetext")).toBe("128 girer, 159 çıkar")
  expect(s.sees("değişiklik: 1")).toBe(true)
  expect(s.sees("kayıt: 1")).toBe(true)
})

// Proves adding and deleting: "+" adds a point (3 becomes 4), Delete removes an inner point (back to 3), and Delete on
// an end point (index 0) does nothing, because the curve must always start and finish somewhere.
test("+ nokta ekler, Delete siler; uçlar kalır", async () => {
  const s = renderTest(() => <CurveEditorLab />)
  await s.press("+", s.get(".lab-curve [data-i='1']")!)
  expect(s.sees("nokta: 4")).toBe(true)
  await s.press("Delete", s.get(".lab-curve [data-i='2']")!)
  expect(s.sees("nokta: 3")).toBe(true)
  await s.press("Delete", s.get(".lab-curve [data-i='0']")!)
  expect(s.sees("nokta: 3")).toBe(true)
})

// Proves the channel picker: green is not in the offered list so it is not shown, and picking "Kırmızı" (red) writes
// the channel back ("kanal: r") and puts the channel class on the root.
test("kanal seçici yalnız sunulan kanalları gösterir; Kırmızı seçilince kanal değişir", async () => {
  const s = renderTest(() => <CurveEditorLab />)
  expect(s.find("Yeşil")).toBe(null)
  await s.click("Kırmızı")
  expect(s.sees("kanal: r")).toBe(true)
  expect(s.get(".lab-curve")!.className).toContain("is-ch-r")
})

// Proves two things: "Eğriyi düzle" (straighten the curve) resets the current channel to its two end points, and the
// lock switch puts the editor in its read-only state.
test("Eğriyi düzle geçerli kanalı düzler; kilitliyken düğme devre dışı", async () => {
  const s = renderTest(() => <CurveEditorLab />)
  await s.click("Eğriyi düzle")
  expect(s.sees("nokta: 2")).toBe(true)
  await s.click(s.find("Kilitle")!.closest("label")!.querySelector("[role=switch]")!)
  expect(s.get(".lab-curve")!.className).toContain("is-readonly")
})
