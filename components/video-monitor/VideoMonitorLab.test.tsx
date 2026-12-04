import { test, expect, renderTest } from "march/testing"
import { VideoMonitorLab } from "./VideoMonitorLab.tsx"

// Tests for VideoMonitorLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the source monitor with our name, class, marks, markers and guides; our edit button reporting the
// marked range; the program monitor drawing into a canvas without a mode chip; the bare monitor without its parts.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <VideoMonitorLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of VideoMonitorLab.tsx with VideoMonitor's own m-vm-* classes.

// Proves the source monitor: our class, the timecode, two markers on the mark bar and both guides.
test("kaynak monitörü: zaman kodu, işaretçiler, kılavuzlar", () => {
  const s = renderTest(() => <VideoMonitorLab />)
  expect(s.get(".lab-main .m-vm")!.classList.contains("my-monitor")).toBe(true)
  expect(s.get(".lab-main .m-vm-tc")).toBeTruthy()
  expect(s.all(".lab-main .m-vm-marker").length).toBe(2)
  expect(s.get(".lab-main .m-vm-safe")).toBeTruthy()
  expect(s.get(".lab-main .m-vm-thirds")).toBeTruthy()
  expect(s.sees("işaret 1–3")).toBe(true)
})

// Proves onInsert: our "Ekle" button sends the marked range.
test("Ekle işaretli aralığı bildirir", async () => {
  const s = renderTest(() => <VideoMonitorLab />)
  await s.click(".lab-main .m-vm-insert")
  expect(s.sees("ekle 1–3")).toBe(true)
})

// Proves program mode and parts: a canvas instead of a video, no mode chip; the bare monitor has no timecode and no
// transport.
test("program kipi tuvale çizer; çıplak monitörde parçalar yok", () => {
  const s = renderTest(() => <VideoMonitorLab />)
  expect(s.get(".lab-program .m-vm-canvas")).toBeTruthy()
  expect(s.get(".lab-program .m-vm-mode")).toBe(null)
  expect(s.get(".lab-bare .m-vm-tc")).toBe(null)
  expect(s.get(".lab-bare .m-vm-transport")).toBe(null)
})
