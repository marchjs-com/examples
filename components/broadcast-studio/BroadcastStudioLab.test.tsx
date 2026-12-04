import { test, expect, renderTest } from "march/testing"
import { BroadcastStudioLab } from "./BroadcastStudioLab.tsx"

// Tests for BroadcastStudioLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our names and scenes, taking a scene to Program, and the bare studio without a panel.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels and scenes: the region's name and our three scenes in the strip.
test("own name and scenes", () => {
  const s = renderTest(() => <BroadcastStudioLab />)
  expect(s.get(".lab-studio")!.getAttribute("aria-label")).toBe("Lab studio")
  expect(s.all(".lab-main .m-bs-scene").length).toBe(3)
})

// Proves onProgramChange: the preview scene goes to Program with our "Cut to it" button.
test("take a scene", async () => {
  const s = renderTest(() => <BroadcastStudioLab />)
  await s.click(".lab-main .m-bs-take")
  expect(s.get(".lab-state")!.textContent).toBe("program: two")
})

// Proves panel={false} and previewMonitor={false}: no side panel, no preview monitor.
test("bare studio", () => {
  const s = renderTest(() => <BroadcastStudioLab />)
  expect(s.get(".lab-bare .m-bs-panel")).toBe(null)
  expect(s.get(".lab-bare .m-bs-monitor.is-preview")).toBe(null)
})
