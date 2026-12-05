// Tests for ExportDialogLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ExportDialogLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The dialog opens in the page's dialog layer; it has the Lab's class `lab-export`.
// The tests only read the Lab's own Turkish texts and classes, so they pass in any page language.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ExportDialogLab } from "./ExportDialogLab.tsx"

// "Aç" opens the dialog with our own title and summary; the columns come from the schema's labels.
test("açılınca kendi başlığı ve şema sütunları görünür", async () => {
  const s = renderTest(() => <ExportDialogLab />)
  await s.click("Aç")
  await s.flush()
  expect(s.sees("Bitkileri dışa aktar")).toBe(true)
  expect(s.sees("3 bitki · 3 alan")).toBe(true)
  expect(s.sees("Sulama (gün)")).toBe(true)
})

// download={false}: "Oluştur" hands the file to onExport (JSON, as the defaults say) and closes the dialog.
test("Oluştur dosyayı onExport'a verir", async () => {
  const s = renderTest(() => <ExportDialogLab />)
  await s.click("Aç")
  await s.click("Oluştur")
  await s.flush()
  expect(s.sees("Dosya: bitkiler.json (3 satır)")).toBe(true)
  expect(s.sees("Bitkileri dışa aktar")).toBe(false)
})

// Our own column list replaces the schema's: two columns.
test("kendi sütunlarımız kullanılır", async () => {
  const s = renderTest(() => <ExportDialogLab />)
  await s.click("Kendi sütunlarım")
  await s.click("Aç")
  await s.flush()
  expect(s.sees("3 bitki · 2 alan")).toBe(true)
})
