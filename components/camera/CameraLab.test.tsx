import { test, expect, renderTest } from "march/testing"
import { CameraLab } from "./CameraLab.tsx"

// Tests for CameraLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our accessible name, the looks bar with our own look, the controlled mode, and the bare camera
// with our own start screen.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels.camera and filters: the region's name and our "Night" look in the bar.
test("own name and own look", () => {
  const s = renderTest(() => <CameraLab />)
  expect(s.get(".lab-camera")!.getAttribute("aria-label")).toBe("Lab camera")
  expect(s.sees("Night")).toBeTruthy()
})

// Proves onFilterChange: picking a look writes it to the state line.
test("a look is picked", async () => {
  const s = renderTest(() => <CameraLab />)
  const night = s.all(".lab-main .m-cam-look button").find((b) => b.textContent!.includes("Night"))!
  await s.click(night)
  expect(s.get(".lab-state")!.textContent!.includes("look: night")).toBeTruthy()
})

// Proves startScreen and controls={false}: our start button instead of the built-in screen, no controls.
test("own start screen on the bare camera", () => {
  const s = renderTest(() => <CameraLab />)
  expect(s.get(".lab-bare .lab-start")).toBeTruthy()
  expect(s.get(".lab-bare .m-cam-bottom")).toBe(null)
})
