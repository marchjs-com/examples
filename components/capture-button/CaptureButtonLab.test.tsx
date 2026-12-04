import { test, expect, renderTest } from "march/testing"
import { CaptureButtonLab } from "./CaptureButtonLab.tsx"

// Tests for CaptureButtonLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our label, the controlled recording state and a disabled shutter.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves label and class: the accessible name of the shutter.
test("own label", () => {
  const s = renderTest(() => <CaptureButtonLab />)
  expect(s.get(".lab-shutter")!.getAttribute("aria-label")).toBe("Lab record")
})

// Proves recording + onRecordStart: a click starts recording and aria-pressed follows.
test("video toggles recording", async () => {
  const s = renderTest(() => <CaptureButtonLab />)
  await s.click(".lab-shutter")
  expect(s.get(".lab-state")!.textContent!.includes("recording: true")).toBeTruthy()
  expect(s.get(".lab-shutter")!.getAttribute("aria-pressed")).toBe("true")
})

// Proves disabled.
test("disabled shutter", () => {
  const s = renderTest(() => <CaptureButtonLab />)
  expect((s.get(".lab-bare button") as HTMLButtonElement).disabled).toBeTruthy()
})
