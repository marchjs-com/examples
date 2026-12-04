import { test, expect, renderTest } from "march/testing"
import { LevelIndicatorLab } from "./LevelIndicatorLab.tsx"

// Tests for LevelIndicatorLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the spoken tilt with our label and the level state.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves label: our spoken text for a tilt.
test("own label", () => {
  const s = renderTest(() => <LevelIndicatorLab />)
  expect(s.get(".lab-level")!.getAttribute("aria-label")).toBe("Tilted 12")
})

// Proves tolerance: half a degree counts as level.
test("level within the tolerance", () => {
  const s = renderTest(() => <LevelIndicatorLab />)
  expect(s.get(".lab-bare .m-level.is-level")).toBeTruthy()
})
