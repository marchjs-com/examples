import { test, expect, renderTest } from "march/testing"
import { CaptionEditorLab } from "./CaptionEditorLab.tsx"

// Tests for CaptionEditorLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the editor's regions (timeline and list), the validation warning with its one-click fix, the
// tap-to-sync toolbar, and the read-only / disabled variants.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <CaptionEditorLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.wait(ms or predicate) waits for time or for a condition; s.flush() lets pending updates settle.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of CaptionEditorLab.tsx with the editor's own class hooks (m-ce-…).

// Proves the first render: the region has its custom accessible name, the three cues appear both on the timeline and
// as list rows, the too-fast third cue shows a warning row with a fix button, and the 90 peaks draw 90 waveform bars.
test("ipuçları zaman çizelgesinde ve listede; hızlı satır uyarı ve düzeltme gösterir", async () => {
  const s = renderTest(() => <CaptionEditorLab />)
  await s.flush()
  expect(s.get(".lab-main")!.getAttribute("aria-label")).toBe("Lab düzenleyici")
  expect(s.all(".lab-main .m-ce-cue").length).toBe(3)
  expect(s.all(".lab-main .m-ce-row[aria-selected]").length).toBe(3)
  expect(s.get(".lab-main .m-ce-row.is-issue .m-ce-fix")).toBeTruthy()
  expect(s.all(".lab-main .m-ce-peaks rect").length).toBe(90)
})

// Proves the fix button: one click repairs the cue, onChange fires once (the counter shows 1) and the warning row is
// gone because the cue now passes validation.
test("tek tıkla düzeltme bir değişiklik sayılır ve uyarıyı kaldırır", async () => {
  const s = renderTest(() => <CaptionEditorLab />)
  await s.click(".lab-main .m-ce-fix")
  expect(s.get(".lab-changes")!.textContent).toBe("Değişiklik: 1")
  expect(s.get(".lab-main .m-ce-row.is-issue")).toBe(null)
})

// Proves the bound `tap` prop and the variants: the tap bar is absent until the button switches tap mode on, the
// custom "split" label shows, the transcribe button exists because a transcriber was given, the disabled editor has no
// toolbar but shows our own waveform node, and the file-based read-only editor hides its list (parts.list: false).
test("dokun-eşle düğmesi bağlı; salt okunur ve devre dışı örnekler", async () => {
  const s = renderTest(() => <CaptionEditorLab />)
  expect(s.get(".lab-main .m-ce-tapbar")).toBe(null)
  await s.click(".lab-tap")
  expect(s.get(".lab-main .m-ce-tapbar")).toBeTruthy()
  expect(s.get(".lab-main .m-ce-split")!.textContent!.trim()).toBe("Kes")
  expect(s.get(".lab-main .m-ce-transcribe")).toBeTruthy()
  expect(s.get(".lab-off .m-ce-bar")).toBe(null)
  expect(s.get(".lab-off .lab-wave")).toBeTruthy()
  expect(s.get(".lab-src .m-ce-list")).toBe(null)
})
