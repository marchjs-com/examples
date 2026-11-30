// Tests for UiDesignerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <UiDesignerLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.get / s.all(selector) find elements, s.sees(text) says whether the page shows a text, s.click(textOrElement)
//   clicks like a user and waits for the view to update (so a test that clicks is async and awaits it).
// - The checks read what a person (or a screen reader) can observe: the code the designer wrote (the CodeView at the
//   bottom), the drawn page, the palette's and the layers' rows, aria attributes. Internals are free to change.
// To adapt them: copy one test, change the button it clicks or the text it expects.

import { test, expect, renderTest } from "march/testing"
import { UiDesignerLab } from "./UiDesignerLab.tsx"

// The page is drawn from the file without a build: the heading, the Button's text, and the expression `{greeting}`
// as the Lab's own warning badge (DesignPreview's `expressions`).
test("the page is drawn from the file; an expression shows as our own node", () => {
  const s = renderTest(() => <UiDesignerLab />)
  expect(s.sees("Ayarlar")).toBe(true)
  expect(s.sees("{greeting}")).toBe(true)
  // every drawn element carries its source mark (file:line:col): what the canvas maps a click to
  expect(s.get(".lab-preview [data-m-src^='Panel.tsx:']") !== null).toBe(true)
})

// The model's actions write clean code: one attribute changes, nothing else in the file moves; Undo puts it back.
test("setAttr and setText write the file; undo and redo walk the steps", async () => {
  const s = renderTest(() => <UiDesignerLab />)
  await s.click("Düğmeyi birincil yap")
  expect(s.sees(`<Button variant="primary">Kaydet</Button>`)).toBe(true)
  await s.click("Düğme metni: Uygula")
  expect(s.sees(`<Button variant="primary">Uygula</Button>`)).toBe(true)
  expect(s.sees("Adımlar: variant değişti → Metin değişti")).toBe(true)
  await s.click("Geri al")
  await s.click("Geri al")
  expect(s.sees(`<Button variant="secondary">Kaydet</Button>`)).toBe(true)
  await s.click("Yinele")
  expect(s.sees(`<Button variant="primary">Kaydet</Button>`)).toBe(true)
})

// insert adds the element at the end of the Panel's root, indented like its siblings, and the drawn page follows.
test("insert adds an element the page draws at once", async () => {
  const s = renderTest(() => <UiDesignerLab />)
  await s.click("Rozet ekle")
  expect(s.sees(`<Badge tone="success">Eklendi</Badge>`)).toBe(true)
  expect(s.sees("Eklendi")).toBe(true)
})

// The palette lists every item with its Turkish name and March name; renderCard draws the second palette's cards;
// the layers name the tree's elements; the custom labels name the regions.
test("palette, layers and the parts' own texts", () => {
  const s = renderTest(() => <UiDesignerLab />)
  expect(s.get("[aria-label='Parça listesi']") !== null).toBe(true)
  expect(s.sees("Düğme · Button")).toBe(true)
  expect(s.get("[aria-label='Öğe ağacı']") !== null).toBe(true)
  expect(s.all(".m-dzl-row").length > 0).toBe(true)
  expect(s.get("[aria-label='İkinci tuval']") !== null).toBe(true)
  expect(s.sees("Bir öğe seç")).toBe(true)
})
