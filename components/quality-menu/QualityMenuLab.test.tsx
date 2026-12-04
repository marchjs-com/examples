import { test, expect, renderTest } from "march/testing"
import { QualityMenuLab } from "./QualityMenuLab.tsx"

// Tests for QualityMenuLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the gear button named by our label, the tag of the chosen source, and the plain menu.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves labels.quality names the button and the chosen source (1080p) carries the HD tag.
test("düğme adı ve HD etiketi", () => {
  const s = renderTest(() => <QualityMenuLab />)
  expect(s.get(".lab-main .m-qm")!.getAttribute("aria-label")!.startsWith("Çözünürlük")).toBe(true)
  expect(s.get(".lab-main .m-qm-badge")!.textContent).toBe("HD")
})

// Proves tags={false}: no tag on the plain menu's button.
test("etiketsiz menü", () => {
  const s = renderTest(() => <QualityMenuLab />)
  expect(s.get(".lab-bare .m-qm-badge")).toBe(null)
})
