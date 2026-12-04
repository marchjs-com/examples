import { test, expect, renderTest } from "march/testing"
import { FocusReticleLab } from "./FocusReticleLab.tsx"

// Tests for FocusReticleLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the landing point, our lock tag and the exposure slider.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves locked and lockLabel: the tag shows our text.
test("lock tag", () => {
  const s = renderTest(() => <FocusReticleLab />)
  expect(s.get(".lab-focus .m-focus-lock")!.textContent).toBe("LAB LOCK")
})

// Proves exposureLabel: the slider is named.
test("exposure slider", () => {
  const s = renderTest(() => <FocusReticleLab />)
  expect(s.get(".lab-focus [role=slider]")!.getAttribute("aria-label")).toBe("Lab exposure")
})

// Proves at={null}: hidden.
test("hidden without a point", () => {
  const s = renderTest(() => <FocusReticleLab />)
  expect(s.get(".lab-bare .m-focus.is-off")).toBeTruthy()
})
