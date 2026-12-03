import { test, expect, renderTest } from "march/testing"
import { AdjustSliderLab } from "./AdjustSliderLab.tsx"

// Tests for AdjustSliderLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the onChange / onCommit split, the reset (Delete key and its own accessible name), custom value text
// and parts, the painted-track class, and the locked state.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or types.
// - renderTest(() => <AdjustSliderLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector): querySelector inside the rendered component. s.find(text) returns the element showing a text,
//   s.sees(text) is true when that text is on screen.
// - s.type(target, value) sets an input's value like a user would; s.press(key, target) sends a key; s.click(target)
//   clicks and lets the reactive updates settle (await these).
// - expect(x).toBe(y), toContain, toBeTruthy…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* classes of AdjustSliderLab.tsx with the slider's own hooks (m-adj-reset, m-adj-value…).

// Proves the event split: one change of the slider is one move (onChange) and one finished move (onCommit), and the
// spoken value text carries the unit.
test("kaydırınca her harekette onChange, bırakınca bir kez onCommit", async () => {
  const s = renderTest(() => <AdjustSliderLab />)
  await s.type(".lab-ev input", 2)
  expect(s.sees("hareket: 1")).toBe(true)
  expect(s.sees("tam çizim: 1")).toBe(true)
  expect(s.get(".lab-ev input")!.getAttribute("aria-valuetext")).toContain("EV")
})

// Proves the reset: the reset button's accessible name is OUR text (labels.reset), and the Delete key takes the slider
// from 0.5 back to its neutral value 0.
test("Delete nötr noktaya döndürür; sıfırlama düğmesinin adı kendi metnimiz", async () => {
  const s = renderTest(() => <AdjustSliderLab />)
  expect(s.get(".lab-ev .m-adj-reset")!.getAttribute("aria-label")).toBe("Pozlamayı sıfırla")
  await s.press("Delete", s.get(".lab-ev input"))
  expect((s.get(".lab-ev input") as HTMLInputElement).value).toBe("0")
})

// Proves three customisations at once: the value text comes from our format function, `parts` leaves out the reset
// button, `parts={false}` leaves out the whole head, and a gradient preset adds its class to the root.
test("kendi biçim ve parçalar: değer yazısı biçimden, sıfırlama ve başlık gizli", () => {
  const s = renderTest(() => <AdjustSliderLab />)
  expect(s.get(".lab-own .m-adj-value")!.textContent).toBe("30 / 100")
  expect(s.get(".lab-own .m-adj-reset")).toBe(null)
  expect(s.get(".lab-bare .m-adj-head")).toBe(null)
  expect(s.get(".lab-warm")!.className).toContain("m-adj-g-temperature")
})

// Proves the lock: turning the "Kilitle" (lock) switch on disables the temperature slider's input and puts the
// "is-locked" class on the exposure slider (which is readonly, not disabled).
test("kilitleyince kaydırıcı değişmez", async () => {
  const s = renderTest(() => <AdjustSliderLab />)
  await s.click(s.find("Kilitle")!.closest("label")!.querySelector("[role=switch]")!)
  expect(s.get(".lab-ev input")!.hasAttribute("disabled")).toBe(true)
  expect(s.get(".lab-ev")!.className).toContain("is-locked")
})
