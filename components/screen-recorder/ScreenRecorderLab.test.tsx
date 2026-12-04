import { test, expect, renderTest } from "march/testing"
import { ScreenRecorderLab } from "./ScreenRecorderLab.tsx"

// Tests for ScreenRecorderLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our names, the two choices we offer, and the bare recorder without its setup options.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels: the region's name and our Start text.
test("own names", () => {
  const s = renderTest(() => <ScreenRecorderLab />)
  expect(s.get(".lab-recorder")!.getAttribute("aria-label")).toBe("Lab recorder")
  expect(s.get(".lab-main .m-sr-start")!.textContent!.includes("Go")).toBeTruthy()
})

// Proves choices: two radios in the picker.
test("two choices", () => {
  const s = renderTest(() => <ScreenRecorderLab />)
  expect(s.all(".lab-main .m-sr-what [role=radio]").length).toBe(2)
})

// Proves options={false}: no setup choices, Start stays.
test("setup options off", () => {
  const s = renderTest(() => <ScreenRecorderLab />)
  expect(s.get(".lab-bare .m-sr-options")).toBe(null)
  expect(s.get(".lab-bare .m-sr-start")).toBeTruthy()
})
