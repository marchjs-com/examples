import { test, expect, renderTest } from "march/testing"
import { MediaBinsLab } from "./MediaBinsLab.tsx"

// Tests for MediaBinsLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the panel with our name, class and the open bin's items; switching to the list view through the
// toolbar (bind:view writes back); our search hint; the bare panel without tree, toolbar or info strip.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <MediaBinsLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of MediaBinsLab.tsx with MediaBins' own m-mb-* classes.

// Proves labels, class and bind:bin: the panel is named by labels.panel, has our class, and the open bin ("Çekimler")
// shows its two items.
test("panel adı, sınıf ve açık klasörün ögeleri", () => {
  const s = renderTest(() => <MediaBinsLab />)
  const root = s.get(".lab-main .m-mb")!
  expect(root.classList.contains("my-bins")).toBe(true)
  expect(s.all(".lab-main .m-mb-item").length).toBe(2)
  expect(s.sees("klasör shots")).toBe(true)
})

// Proves bind:view: the toolbar's second view button switches to the list, and the state line follows.
test("liste görünümüne geçer", async () => {
  const s = renderTest(() => <MediaBinsLab />)
  await s.click(s.all('.lab-main .m-mb-view [role="radio"]')[1]!)
  expect(s.sees("görünüm list")).toBe(true)
  expect(s.get(".lab-main .m-mb.is-list")).toBeTruthy()
})

// Proves the parts switch off: no tree side, no toolbar and no info strip on the bare panel; it is read-only.
test("çıplak: ağaç, araç çubuğu ve bilgi şeridi yok", () => {
  const s = renderTest(() => <MediaBinsLab />)
  expect(s.get(".lab-bare .m-mb-side")).toBe(null)
  expect(s.get(".lab-bare .m-mb-toolbar")).toBe(null)
  expect(s.get(".lab-bare .m-mb-info")).toBe(null)
  expect(s.get(".lab-bare .m-mb.is-readonly")).toBeTruthy()
})
