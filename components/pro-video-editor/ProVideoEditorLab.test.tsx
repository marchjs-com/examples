import { test, expect, renderTest } from "march/testing"
import { ProVideoEditorLab } from "./ProVideoEditorLab.tsx"

// Tests for ProVideoEditorLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the pro panels with our names next to VideoEditor's, the source loaded by onReady, the speed panel
// on the selected clip, and the bare editor without any pro panel.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <ProVideoEditorLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.flush(): lets pending updates settle (the editor calls onReady once it is in the page).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of ProVideoEditorLab.tsx with VideoEditor's m-ve-* classes and the
// parts' roots (m-tr: TimeRemapEditor, m-tm: TrimMonitor, m-mb: MediaBins).

// The tab names of an editor's side panel.
const tabs = (s: { all: (q: string) => ArrayLike<Element> }, scope: string) => Array.from(s.all(`${scope} .m-ve-side [role=tab]`)).map((b) => b.textContent!.trim())

// Proves the panels and labels: VideoEditor's tabs, then the pro tabs with our names; the region has our name and class.
test("profesyonel paneller kendi adlarıyla", async () => {
  const s = renderTest(() => <ProVideoEditorLab />)
  await s.flush()
  const names = tabs(s, ".lab-main")
  expect(names).toContain("Arşiv")
  expect(names).toContain("Tempo")
  expect(names).toContain("Kesme")
  expect(names).toContain("Işık")
  expect(s.get(".lab-main .m-ve")!.getAttribute("aria-label")).toBe("Lab kurgu")
  expect(s.get(".lab-main .m-ve")!.classList.contains("my-pro")).toBe(true)
})

// Proves onReady and the pro api: the source is loaded, the speed panel shows the selected clip's TimeRemapEditor
// without presets (remapProps), and cutAt finds the cut at 4 s.
test("onReady kaynağı yükler, hız paneli seçili klipte", async () => {
  const s = renderTest(() => <ProVideoEditorLab />)
  await s.flush()
  expect(s.sees("kaynak Bir gün")).toBe(true)
  expect(s.sees("kesme 4 sn")).toBe(true)
  expect(s.get(".lab-main .m-tr")).toBeTruthy()
  expect(s.get(".lab-main .m-tr-presets")).toBe(null)
})

// Proves the parts switch off: the bare editor has only VideoEditor's own three tabs (media, text, inspector; no
// effects were given), in any language.
test("çıplak: profesyonel paneller kapalı", async () => {
  const s = renderTest(() => <ProVideoEditorLab />)
  await s.flush()
  expect(tabs(s, ".lab-bare").length).toBe(3)
  expect(s.get(".lab-bare .m-pve-badge")).toBe(null)
})
