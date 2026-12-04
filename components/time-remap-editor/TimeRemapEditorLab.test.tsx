import { test, expect, renderTest } from "march/testing"
import { TimeRemapEditorLab } from "./TimeRemapEditorLab.tsx"

// Tests for TimeRemapEditorLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our name, class and slider names; our "Yarım" preset writing the clip back (bind:clip) and our own
// curve animation running; the value-graph panel without its parts; the bare read-only panel without a graph.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <TimeRemapEditorLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of TimeRemapEditorLab.tsx with TimeRemapEditor's m-tr-* classes.

// Proves labels: the group is named by labels.panel, has our class, and the one segment slider is "Bölüm 1".
test("ad, sınıf ve kaydırıcı adları", () => {
  const s = renderTest(() => <TimeRemapEditorLab />)
  const root = s.get(".lab-main .m-tr")!
  expect(root.getAttribute("aria-label")).toBe("Lab hız")
  expect(root.classList.contains("my-remap")).toBe(true)
  expect(s.get(".lab-main .m-tr-seg")!.getAttribute("aria-label")).toBe("Bölüm 1")
  expect(s.sees("süre 4.00 sn")).toBe(true)
})

// Proves presets and bind:clip: our "Yarım" chip makes the 4 s clip last 8 s, and our curve animation ran instead of
// the built-in one.
test("Yarım hazır ayarı klibi iki katına çıkarır", async () => {
  const s = renderTest(() => <TimeRemapEditorLab />)
  const chip = s.all(".lab-main .m-tr-preset button").find((b: Element) => b.textContent === "Yarım")!
  await s.click(chip)
  expect(s.sees("süre 8.00 sn")).toBe(true)
  expect(s.sees("dönüşüm 1")).toBe(true)
})

// Proves the parts: the value panel has no mode switch, presets or freeze; the bare one has no graph and is read-only.
test("parçalar kapanır, salt okunur", () => {
  const s = renderTest(() => <TimeRemapEditorLab />)
  expect(s.get(".lab-value .m-tr.is-value")).toBeTruthy()
  expect(s.get(".lab-value .m-tr-mode")).toBe(null)
  expect(s.get(".lab-value .m-tr-presets")).toBe(null)
  expect(s.get(".lab-value .m-tr-freeze")).toBe(null)
  expect(s.get(".lab-bare .m-tr-graph")).toBe(null)
  expect(s.get(".lab-bare .m-tr.is-readonly")).toBeTruthy()
})
