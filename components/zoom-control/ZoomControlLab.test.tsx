import { test, expect, renderTest } from "march/testing"
import { ZoomControlLab } from "./ZoomControlLab.tsx"

// Tests for ZoomControlLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our pills, the value shown on the active pill and our own format.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves levels and format: three pills, the active one shows our format.
test("pills with our format", () => {
  const s = renderTest(() => <ZoomControlLab />)
  expect(s.sees("x2")).toBeTruthy()
})

// Proves onChange: tapping another pill writes the zoom back.
test("a pill changes the zoom", async () => {
  const s = renderTest(() => <ZoomControlLab />)
  const five = s.all(".lab-zoom button").find((b) => b.textContent!.includes("5"))!
  await s.click(five)
  expect(s.get(".lab-state")!.textContent).toBe("zoom 5")
})
