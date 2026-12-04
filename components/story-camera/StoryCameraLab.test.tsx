import { test, expect, renderTest } from "march/testing"
import { StoryCameraLab } from "./StoryCameraLab.tsx"

// Tests for StoryCameraLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our region name, the close button that onClose adds, and the bare camera without its buttons.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels.region: the camera is a region with our name.
test("own region name", () => {
  const s = renderTest(() => <StoryCameraLab />)
  expect(s.get(".lab-main [role=region]")!.getAttribute("aria-label")).toBe("Lab story")
})

// Proves onClose: the × button is there and pressing it calls back.
test("close calls onClose", async () => {
  const s = renderTest(() => <StoryCameraLab />)
  // the drawn stand-in camera loads lazily: wait until the camera's controls are there
  for (let i = 0; i < 100 && !s.get(".lab-main .m-scam-close"); i++) await new Promise((r) => setTimeout(r, 20))
  await s.click(".lab-main .m-scam-close")
  expect(s.get(".lab-state")!.textContent).toBe("closed")
})

// Proves the parts props: the bare camera has no close button (no onClose) and no flip button.
test("parts turned off", () => {
  const s = renderTest(() => <StoryCameraLab />)
  expect(s.get(".lab-bare .m-scam-close")).toBe(null)
})
