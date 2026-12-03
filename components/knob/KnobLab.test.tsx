import { test, expect, renderTest } from "march/testing"
import { KnobLab } from "./KnobLab.tsx"

// Tests for KnobLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: keyboard control of the rotary knob (arrows, End), onCommit counting, double-click reset, the bipolar
// trim with its spoken value, and the disabled knob that leaves the tab order.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it presses keys or waits.
// - renderTest(() => <KnobLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.press(key, element): sends a key press to an element, then lets the reactive updates settle (await it).
// - s.flush(): waits until pending reactive updates have settled.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of KnobLab.tsx with the knob's own role="slider" and m-knob class.

// Proves keyboard control: ArrowUp adds one step (50 to 51), End jumps to the maximum, and onCommit fired twice (once
// per finished change), which the state line shows as "2 bırakış" (2 releases).
test("ok tuşları değeri bir adım değiştirir, End sona götürür; onCommit sayar", async () => {
  const s = renderTest(() => <KnobLab />)
  const knob = s.get('.lab-main [role="slider"]')!
  expect(knob.getAttribute("aria-valuenow")).toBe("50")
  await s.press("ArrowUp", knob)
  expect(knob.getAttribute("aria-valuenow")).toBe("51")
  await s.press("End", knob)
  expect(s.sees("Ses 100 · 2 bırakış")).toBe(true)
})

// Proves two things: a double click resets the knob to its `default` (25), and the bipolar trim grows from the middle,
// gets the is-bipolar class, and speaks its value through valueText ("0.5 desibel", 0.5 decibels) after one ArrowRight step.
test("çift tıklama default'a döner; bipolar trim ortadan büyür ve seslendirilir", async () => {
  const s = renderTest(() => <KnobLab />)
  const knob = s.get('.lab-main [role="slider"]')!
  knob.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }))
  await s.flush()
  expect(knob.getAttribute("aria-valuenow")).toBe("25")
  const trim = s.get('.lab-trim [role="slider"]')!
  await s.press("ArrowRight", trim)
  expect(trim.getAttribute("aria-valuetext")).toBe("0.5 desibel")
  expect(s.get(".lab-trim .m-knob")!.getAttribute("class")).toContain("is-bipolar")
})

// Proves a disabled knob is locked: it is taken out of the tab order (tabindex -1) and a key press does not change it.
test("kapalı düğme sekme sırasında değil ve değişmez", async () => {
  const s = renderTest(() => <KnobLab />)
  const off = s.get('.lab-off [role="slider"]')!
  expect(off.getAttribute("tabindex")).toBe("-1")
  await s.press("ArrowUp", off)
  expect(off.getAttribute("aria-valuenow")).toBe("30")
})
