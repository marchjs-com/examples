import { test, expect, renderTest } from "march/testing"
import { PhotoEditorLab } from "./PhotoEditorLab.tsx"

// Tests for PhotoEditorLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the editor opening with our own name and its menu bar, a part switch removing the menu bar from the
// same editor, our plugin's command adding a layer (and undo removing it), and a rebuild setting (the interface colour).
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <PhotoEditorLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text, a selector or an element, then lets the reactive updates settle.
// - s.flush(): waits until pending updates and lazy loading are done (the editor loads its panels and its sample photo
//   in steps, so tests flush before looking).
// - s.sees(text) is true when that text is on screen; s.text() returns all the text.
// - expect(x).toBe(y), toBeGreaterThan…: the assertions, as in Jest or Vitest.
type Screen = ReturnType<typeof renderTest>
// A helper: reads the "katman: N" (layers) badge; -1 when it is missing.
const layers = (s: Screen) => Number(/katman: (\d+)/.exec(s.get(".lab-layers")?.textContent ?? "")?.[1] ?? -1)
// A helper: the Toggle with this label (its switch input).
const toggle = (s: Screen, label: string) =>
  s.all("label").find((l: Element) => (l.textContent ?? "").includes(label))!

// The editor is an application region named by labels.editor, with a menu bar (role="menubar") at the top.
test("kendi adıyla ve menü çubuğuyla açılır", async () => {
  const s = renderTest(() => <PhotoEditorLab />)
  await s.flush()
  expect(s.get(".lab-editor")?.getAttribute("aria-label")).toBe("Fotoğraf laboratuvarı")
  expect(s.get("[role=menubar]") != null).toBe(true)
})

// A part switch is read live: turning "Menü çubuğu" (menu bar) off removes the menu bar, and the editor stays the same one.
test("Menü çubuğu kapanınca menü kalkar, düzenleyici aynı kalır", async () => {
  const s = renderTest(() => <PhotoEditorLab />)
  await s.flush()
  const editor = s.get(".lab-editor")
  await s.click(toggle(s, "Menü çubuğu"))
  expect(s.get("[role=menubar]")).toBe(null)
  expect(s.get(".lab-editor")).toBe(editor)
})

// The plugin's command (watermark.add) adds one layer to the sample photo; the editor's undo takes it away again.
test("eklenti komutu bir katman ekler, Geri al kaldırır", async () => {
  const s = renderTest(() => <PhotoEditorLab />)
  await s.flush()
  const before = layers(s)
  expect(before).toBeGreaterThan(0)
  await s.click(".lab-watermark")
  expect(layers(s)).toBe(before + 1)
  await s.click("Geri al")
  expect(layers(s)).toBe(before)
})

// A rebuild setting: picking the light interface builds a new editor whose root carries the light class.
test("Açık arayüz yeni bir düzenleyiciyi açık renkle kurar", async () => {
  const s = renderTest(() => <PhotoEditorLab />)
  await s.flush()
  await s.click("Açık")
  await s.flush()
  expect(s.get(".lab-editor")?.classList.contains("m-pe-ui-light")).toBe(true)
})
