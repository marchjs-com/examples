import { test, expect, renderTest } from "march/testing"
import { VideoEditorLab } from "./VideoEditorLab.tsx"

// Tests for VideoEditorLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the editor region with its parts, own labels, extra panel and onReady; an own text preset through
// the topEnd slot (one addClip edit); the aspect switch with onAspectChange; an editor with its panels and top bar off.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <VideoEditorLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of VideoEditorLab.tsx with VideoEditor's own m-ve-* classes (and
// the m-vv / m-mtl roots of its VideoViewer and MediaTimeline).

// The tab names of an editor's side panel.
const tabs = (s: { all: (q: string) => ArrayLike<Element> }, scope: string) => Array.from(s.all(`${scope} .m-ve-side [role=tab]`)).map((b) => b.textContent!.trim())

// Proves the whole editor: a region named by labels.editor with the class, the monitor and the timeline inside, the
// Effects tab (a provider was given) and the extra "Notlar" panel, the renamed Export button, and onReady ran.
test("düzenleyici: bölge, parçalar, efekt ve ek panel, etiketler, onReady", async () => {
  const s = renderTest(() => <VideoEditorLab />)
  await s.flush()
  const root = s.get(".lab-main .m-ve")!
  expect(root.getAttribute("role")).toBe("region")
  expect(root.getAttribute("aria-label")).toBe("Lab düzenleyici")
  expect(root.classList.contains("my-editor")).toBe(true)
  expect(s.get(".lab-main .m-ve-monitor .m-vv")).toBeTruthy()
  expect(s.get(".lab-main .m-ve-timeline .m-mtl")).toBeTruthy()
  expect(tabs(s, ".lab-main")).toContain("Notlar")
  expect(tabs(s, ".lab-main").length).toBe(5)
  expect(s.get(".lab-main .m-ve-export-btn")!.textContent!.trim()).toBe("Paylaş")
  expect(s.get(".lab-main .m-ve-versions")).toBeFalsy()
  expect(s.sees("hazır")).toBe(true)
})

// Proves the slot and the presets: the topEnd button calls api.addText("hello"), which is one addClip edit (onChange).
test("topEnd düğmesi kendi metin hazır ayarını ekler", async () => {
  const s = renderTest(() => <VideoEditorLab />)
  await s.flush()
  await s.click(".lab-main .my-title")
  expect(s.sees("son işlem addClip")).toBe(true)
})

// Proves the aspect switch: picking 9:16 checks that radio and onAspectChange reports it.
test("en-boy düğmesi 9:16 seçer ve bildirir", async () => {
  const s = renderTest(() => <VideoEditorLab />)
  const radio = Array.from(s.all(".lab-main .m-ve-aspect [role=radio]")).find((b) => b.textContent!.trim() === "9:16")!
  await s.click(radio)
  expect(radio.getAttribute("aria-checked")).toBe("true")
  expect(s.sees("oran 9:16")).toBe(true)
})

// Proves parts switch off: no top bar and no side panel, only the monitor and the timeline; motion={false} is still.
test("çıplak: üst çubuk ve paneller kapalı", async () => {
  const s = renderTest(() => <VideoEditorLab />)
  const root = s.get(".lab-bare .m-ve")!
  expect(s.get(".lab-bare .m-ve-top")).toBeFalsy()
  expect(s.get(".lab-bare .m-ve-side")).toBeFalsy()
  expect(root.classList.contains("is-still")).toBe(true)
  expect(s.get(".lab-bare .m-vv")).toBeTruthy()
})
