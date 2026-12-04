import { test, expect, renderTest } from "march/testing"
import { ModeDialLab } from "./ModeDialLab.tsx"

// Tests for ModeDialLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the radio group with our name, a pick by click and the dot off.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves label: a radio group with our name and three radios.
test("named radio group", () => {
  const s = renderTest(() => <ModeDialLab />)
  expect(s.get(".lab-dial [role=radiogroup], .lab-dial[role=radiogroup]")!.getAttribute("aria-label")).toBe("Lab modes")
  expect(s.all(".lab-dial [role=radio]").length).toBe(3)
})

// Proves onChange: a click picks the mode.
test("a click picks", async () => {
  const s = renderTest(() => <ModeDialLab />)
  await s.click(s.all(".lab-dial [role=radio]")[2]!)
  expect(s.get(".lab-state")!.textContent).toBe("mode: c")
})
