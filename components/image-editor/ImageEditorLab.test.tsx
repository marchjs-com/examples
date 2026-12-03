import { test, expect, renderTest } from "march/testing"
import { ImageEditorLab } from "./ImageEditorLab.tsx"

// Tests for ImageEditorLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the editor opening with our own texts and steps, switching to the light step, the change event, and
// the cancel button.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <ImageEditorLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text, a selector or an element, then lets the reactive updates settle.
// - s.type(target, value): sets an input's value like a user would. s.flush(): waits until pending updates and lazy
//   loading are done (the editor loads its parts and its photo in steps, so tests flush before looking).
// - s.sees(text) is true when that text is on screen; s.text() returns all the text.
// - expect(x).toBe(y), toBeGreaterThan…: the assertions, as in Jest or Vitest.
type Screen = ReturnType<typeof renderTest>
// A helper: finds the step button in the editor's rail by its accessible name or its text.
const step = (s: Screen, name: string) =>
  s.all(".m-ied-rail button").find((b: Element) => (b.getAttribute("aria-label") ?? b.textContent ?? "").includes(name))!
// A helper: reads the "değişiklik: N" (changes) counter from the page text; -1 when it is missing.
const changes = (s: Screen) => Number(/değişiklik: (\d+)/.exec(s.text())?.[1] ?? -1)

// Proves the labels reach the screen: the editor's accessible name, the Done and Cancel buttons, exactly three steps in
// the rail, and the heading of the first step ("Kes" = crop).
test("kendi metinleriyle açılır: ad, Kaydet, Vazgeç ve üç adım", async () => {
  const s = renderTest(() => <ImageEditorLab />)
  await s.flush()
  expect(s.get(".m-ied")?.getAttribute("aria-label")).toBe("Fotoğraf stüdyosu")
  expect(s.sees("Kaydet")).toBe(true)
  expect(s.sees("Vazgeç")).toBe(true)
  expect(s.all(".m-ied-rail button").length).toBe(3)
  expect(s.get(".m-ied-title")?.textContent).toBe("Kes")
})

// Proves our own adjustment list: after switching to the light step the heading changes, and the panel offers exactly
// four adjustments (three built-in, one ours) with the renamed "Parlaklık" and our own "Vinyet".
test("Işık adımına geçince başlık değişir, kendi ayar listesi görünür", async () => {
  const s = renderTest(() => <ImageEditorLab />)
  await s.flush()
  await s.click(step(s, "Işık"))
  await s.flush()
  expect(s.get(".m-ied-title")?.textContent).toBe("Işık")
  expect(s.all(".m-ied-chips button").length).toBe(4)
  expect(s.sees("Parlaklık")).toBe(true)
  expect(s.sees("Vinyet")).toBe(true)
})

// Proves onChange: starting from the light step, moving the slider raises the change counter above what it was before.
test("kaydırıcıyı oynatınca onChange sayılır", async () => {
  const s = renderTest(() => <ImageEditorLab />)
  await s.click("Işıkla başla")
  await s.flush()
  const before = changes(s)
  await s.type(s.get(".m-ied-panel input[type=range]")!, "1")
  await s.flush()
  expect(changes(s)).toBeGreaterThan(before)
})

// Proves onCancel: pressing "Vazgeç" (cancel) calls the handler once, shown as "vazgeçildi: 1".
test("Vazgeç onCancel'ı çağırır", async () => {
  const s = renderTest(() => <ImageEditorLab />)
  await s.flush()
  await s.click("Vazgeç")
  expect(s.sees("vazgeçildi: 1")).toBe(true)
})
