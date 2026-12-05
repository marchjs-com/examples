// Tests for BulkActionBarLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <BulkActionBarLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The bar gets the Lab's class `lab-bulk`; it is `hidden` while nothing is selected and has `is-open` while shown;
//   its spoken sentence is in `.m-bulk-bar-said`.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { BulkActionBarLab } from "./BulkActionBarLab.tsx"

// Nothing selected: the bar is hidden (out of the tab order); selecting shows it with our own count sentence.
test("seçim olunca çubuk görünür", async () => {
  const s = renderTest(() => <BulkActionBarLab />)
  expect(s.get(".lab-bulk")?.hasAttribute("hidden")).toBe(true)
  await s.click("3 seç")
  await s.flush()
  expect(s.get(".lab-bulk")?.hasAttribute("hidden")).toBe(false)
  expect(s.get(".lab-bulk .m-bulk-bar-said")?.textContent).toBe("3 kayıt seçildi")
})

// "Select all" (labels.selectAll) runs onSelectAll and then hides itself, because every item is selected.
test("tümünü seç sayıyı toplama çıkarır", async () => {
  const s = renderTest(() => <BulkActionBarLab />)
  await s.click("3 seç")
  await s.click("40 kaydın hepsi")
  await s.flush()
  expect(s.sees("Seçili: 40 / 40 · son istek: tümü")).toBe(true)
  expect(s.sees("40 kaydın hepsi")).toBe(false)
})

// The clear button is named by labels.clear and calls onClear.
test("temizle seçimi bırakır", async () => {
  const s = renderTest(() => <BulkActionBarLab />)
  await s.click("3 seç")
  await s.click("Seçimi bırak")
  await s.flush()
  expect(s.sees("son istek: temizle")).toBe(true)
})

// An action runs its onSelect; placement switches to the inline strip; labels.bar names the bar.
test("eylem çalışır, yerleşim değişir", async () => {
  const s = renderTest(() => <BulkActionBarLab />)
  await s.click("3 seç")
  await s.click("Etiketle")
  await s.click("Şerit yap")
  await s.flush()
  expect(s.sees("son istek: etiket")).toBe(true)
  expect(s.get(".lab-bulk")?.classList.contains("m-bulk-bar-inline")).toBe(true)
  expect(s.get(".lab-bulk")?.getAttribute("aria-label")).toBe("Kayıt işlemleri")
})
