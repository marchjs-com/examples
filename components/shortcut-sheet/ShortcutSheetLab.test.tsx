// Tests for ShortcutSheetLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ShortcutSheetLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name) and waits for the view
//   to update; s.type(label, text) types into the field with that label or placeholder; s.wait(ms) waits.
// - s.get(selector) / s.all(selector) find elements; s.sees(text) says whether the page shows a text (dialogs are
//   portaled to the page body, and the handle looks there too).
// - The sheet gets the Lab's class `lab-sheet`; its rows are `.m-shortcuts-row` with the action in `dt`.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ShortcutSheetLab } from "./ShortcutSheetLab.tsx"

// bind:open: the button writes $open, the dialog opens with our title and tells us through onOpenChange.
test("yardım düğmesi pencereyi açar", async () => {
  const s = renderTest(() => <ShortcutSheetLab />)
  await s.click("Yardımı aç")
  await s.flush()
  expect(s.sees("Klavye yardımı")).toBe(true)
  expect(s.sees("Son olay: açıldı")).toBe(true)
  expect(s.all(".lab-sheet .m-shortcuts-row").length).toBe(6)
})

// The search filters by action (or by key); a search with no match shows labels.noMatch.
test("arama satırları süzer", async () => {
  const s = renderTest(() => <ShortcutSheetLab />)
  await s.click("Yardımı aç")
  await s.type("Kısayol ara", "rapor")
  await s.wait(400)
  expect(s.all(".lab-sheet .m-shortcuts-row").length).toBe(1)
  await s.type("Kısayol ara", "xyz")
  await s.wait(400)
  expect(s.sees("\"xyz\" bulunamadı")).toBe(true)
})

// inline draws the sheet in the page with its heading; showInactive false hides the dimmed "Dışa aktar" row.
test("sayfada gösterir, çalışmayanı gizler", async () => {
  const s = renderTest(() => <ShortcutSheetLab />)
  await s.click("Sayfada göster")
  expect(s.get(".lab-sheet.m-shortcuts-inline")).not.toBe(null)
  expect(s.sees("Dışa aktar")).toBe(true)
  await s.click("Çalışmayanları gizle")
  expect(s.sees("Dışa aktar")).toBe(false)
})
