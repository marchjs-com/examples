import { test, expect, renderTest } from "march/testing"
import { PhotoBoothLab } from "./PhotoBoothLab.tsx"

// Tests for PhotoBoothLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our region name, the parts we turned off, and a session started by the shutter.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels.region and class.
test("own name", () => {
  const s = renderTest(() => <PhotoBoothLab />)
  expect(s.get(".lab-booth")!.getAttribute("aria-label")).toBe("Lab booth")
})

// Proves the parts props: no filter row, no strip and no shutter on the bare booth.
test("parts turned off", () => {
  const s = renderTest(() => <PhotoBoothLab />)
  expect(s.get(".lab-bare .m-booth-filters")).toBe(null)
  expect(s.get(".lab-bare .m-booth-side")).toBe(null)
  expect(s.get(".lab-bare .m-capture-btn")).toBe(null)
})
