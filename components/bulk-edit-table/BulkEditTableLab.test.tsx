// Tests for BulkEditTableLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <BulkEditTableLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.flush() lets pending updates (rendering, the grid's virtual rows) settle before we look at the page.
// - s.get(selector) returns one element; s.sees(text) says whether the page currently shows a text.
// - s.click(text) clicks the element that shows that text, like a user, and waits for the view to update.
// - The tests look at what a user or a screen reader can see (roles, aria labels, visible texts), not at internals,
//   so they keep passing when the component's internals change.
// To adapt them: copy one test, change the button text or the expected text.
import { test, expect, renderTest } from "march/testing"
import { BulkEditTableLab } from "./BulkEditTableLab.tsx"

// `label` becomes the grid's accessible name, `class` lands on the table, and `labels.rows` writes the row count
// ("3 masraf") while `labels.add` renames the add-row tool: all four are visible to the user.
test("tablo adını, sınıfını ve kendi metinlerini alır", async () => {
  const s = renderTest(() => <BulkEditTableLab />)
  await s.flush()
  expect(s.get("[role=grid]")?.getAttribute("aria-label")).toBe("Masraf formu")
  expect(s.get(".lab-bulk")).not.toBe(null)
  expect(s.sees("3 masraf")).toBe(true)
  expect(s.sees("Masraf ekle")).toBe(true)
})

// "Örnek yapıştır" pastes three tab-separated lines through the api. Turkish numbers and labels are read by the schema
// (3 rows + 3 pasted = 6 records), and the two bad lines (an unreadable amount; 1.450 TL without a note) are counted.
test("yapıştırma satır ekler, sayıları okur ve hataları sayar", async () => {
  const s = renderTest(() => <BulkEditTableLab />)
  await s.click("Örnek yapıştır")
  await s.flush()
  expect(s.sees("Kayıt: 6")).toBe(true)
  // "bilinmiyor" is no amount; 1.450 TL has no note: two rows have problems
  expect(s.sees("2 satırda sorun")).toBe(true)
})

// The table shares one undo history (the `undo` prop) with the Lab's button: undoing from outside the table reverts the
// whole paste as ONE step, so the record count goes back from 6 to 3.
test("paylaşılan geçmişten geri alınca yapıştırma tek adımda geri gider", async () => {
  const s = renderTest(() => <BulkEditTableLab />)
  await s.click("Örnek yapıştır")
  await s.flush()
  await s.click("Geçmişten geri al")
  await s.flush()
  expect(s.sees("Kayıt: 3")).toBe(true)
})

// `rows` is a getter here: the Lab's toggle returns [] and the table shows its own `labels.empty` text.
test("liste boşalınca kendi boş metni görünür", async () => {
  const s = renderTest(() => <BulkEditTableLab />)
  await s.click("Listeyi boşalt")
  await s.flush()
  expect(s.sees("Masraf yok")).toBe(true)
})
