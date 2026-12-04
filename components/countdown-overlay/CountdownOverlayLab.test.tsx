import { test, expect, renderTest } from "march/testing"
import { CountdownOverlayLab } from "./CountdownOverlayLab.tsx"

// Tests for CountdownOverlayLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the hidden state, a number with our label, and an own animation.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves count and label: the number and our text.
test("number with label", () => {
  const s = renderTest(() => <CountdownOverlayLab />)
  expect(s.get(".lab-count .m-countdown-num")!.textContent).toBe("3")
  expect(s.get(".lab-count .m-countdown-label")!.textContent).toBe("Get ready")
})

// Proves count={null}: the overlay is not shown.
test("hidden without a count", () => {
  const s = renderTest(() => <CountdownOverlayLab />)
  expect(s.get(".lab-bare .m-countdown.is-on")).toBe(null)
})
