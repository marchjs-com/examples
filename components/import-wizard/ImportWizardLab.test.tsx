// Tests for ImportWizardLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ImportWizardLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The wizard has the Lab's class `lab-import`; each step starts with its title (`.m-import-title`), and Next is
//   the button named by labels.next ("Devam").
// The tests only read the Lab's own Turkish texts and classes, so they pass in any page language.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ImportWizardLab } from "./ImportWizardLab.tsx"

// The sample is read at once: Next is ready on the first step.
test("örnek dosya hemen okunur", async () => {
  const s = renderTest(() => <ImportWizardLab />)
  await s.flush()
  expect(s.get(".lab-import .m-import-title")?.textContent).toBe("Dosya")
  expect(s.get(".lab-import .m-import-stat")).not.toBe(null)
  expect(s.get(".lab-import .m-import-next")?.hasAttribute("disabled")).toBe(false)
})

// Our own matcher maps "SKU" to the stock code, so every column has a field on the matching step.
test("kendi eşleyicimiz SKU sütununu bulur", async () => {
  const s = renderTest(() => <ImportWizardLab />)
  await s.flush()
  await s.click("Devam")
  await s.flush()
  expect(s.get(".lab-import .m-import-title")?.textContent).toBe("Eşle")
  expect(s.get(".lab-import .m-import-map-row.is-skipped")).toBe(null)
  expect(s.sees("Adım: map")).toBe(true)
})

// skipInvalid={false}: with a negative stock in the file, the wizard waits on the review step until it is fixed.
test("hatalı satır düzelmeden ilerlenmez", async () => {
  const s = renderTest(() => <ImportWizardLab />)
  await s.flush()
  await s.click("Devam")
  await s.click("Devam")
  await s.flush()
  expect(s.get(".lab-import .m-import-title")?.textContent).toBe("Düzelt")
  expect(s.get(".lab-import .m-import-next")?.hasAttribute("disabled")).toBe(true)
})

// bind:step works both ways: the Lab's own button brings the wizard back to its first step.
test("dışarıdan başa dönülür", async () => {
  const s = renderTest(() => <ImportWizardLab />)
  await s.flush()
  await s.click("Devam")
  await s.click("Başa dön")
  await s.flush()
  expect(s.get(".lab-import .m-import-title")?.textContent).toBe("Dosya")
})
