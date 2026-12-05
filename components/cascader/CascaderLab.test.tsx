// Tests for CascaderLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <CascaderLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The field gets the Lab's class `lab-casc`; its button is `.m-casc-trigger` (named by aria-label "Kategori"), the
//   panel's columns are `.m-casc-col`.
// To adapt them: copy one test, change the row you click and the value you expect.
import { test, expect, renderTest } from "march/testing"
import { CascaderLab } from "./CascaderLab.tsx"

// The field shows the path through displayRender: the last label bold, the rest before it.
test("alan yolu gösterir", () => {
  const s = renderTest(() => <CascaderLab />)
  expect(s.get(".lab-casc .m-casc-trigger b")?.textContent).toBe("iOS")
  expect(s.sees("Elektronik › ")).toBe(true)
})

// The clear button (labels.clear) empties the value: onChange reports it and invalid marks the field.
test("temizle değeri boşaltır", async () => {
  const s = renderTest(() => <CascaderLab />)
  await s.click("Seçimi sil")
  await s.flush()
  expect(s.sees("Son olay: değer: boş")).toBe(true)
  expect(s.get(".lab-casc")?.classList.contains("is-invalid")).toBe(true)
})

// With changeOnSelect ("Her düzey") a branch is a value: open the panel, click a top category.
test("her düzey seçilebilir", async () => {
  const s = renderTest(() => <CascaderLab />)
  await s.click("Her düzey")
  await s.click("Kategori")
  await s.flush()
  await s.click("Ev & Yaşam")
  await s.flush()
  expect(s.sees("Son olay: değer: home")).toBe(true)
})

// "Kilitle" sets disabled: the field's button is off and the clear button is gone.
test("kilit alanı kapatır", async () => {
  const s = renderTest(() => <CascaderLab />)
  await s.click("Kilitle")
  await s.flush()
  expect(s.get(".lab-casc .m-casc-trigger")?.hasAttribute("disabled")).toBe(true)
  expect(s.get(".lab-casc .m-casc-clear")).toBe(null)
})
