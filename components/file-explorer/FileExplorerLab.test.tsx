// Tests for FileExplorerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <FileExplorerLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - The main explorer has our class `lab-fexp`; its items are `.m-fx-item` with `data-key` = the item's id and
//   `aria-selected`; the line under the list is `.m-fx-count` (our labels.count).
// - s.press(key, element) sends a key to an element, as the keyboard would; s.click("text") clicks a button by text.
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the key you press or the expected text.
import { test, expect, renderTest } from "march/testing"
import { FileExplorerLab } from "./FileExplorerLab.tsx"

const item = (s: { get(sel: string): Element | null }, id: string) => s.get(`.lab-fexp .m-fx-item[data-key="${id}"]`) as HTMLElement

// Our labels name the list, the count line uses labels.count, and folders come before files.
test("etiketler, sayım ve önce klasörler", async () => {
  const s = renderTest(() => <FileExplorerLab />)
  expect(s.get(".lab-fexp [role=listbox]")?.getAttribute("aria-label")).toBe("Laboratuvar dosyaları")
  expect(s.get(".lab-fexp .m-fx-count")?.textContent).toBe("4 öğe")
  expect(s.get(".lab-fexp .m-fx-item")?.classList.contains("is-folder")).toBe(true)
  // the bare explorer has no toolbar
  expect(s.get(".lab-fexp-bare .m-fx-bar")).toBe(null)
  s.dispose()
})

// bind:selected: our button selects everything; the Delete key calls onDelete, "Geri yükle" brings the list back.
test("seçim, Delete ve geri yükleme", async () => {
  const s = renderTest(() => <FileExplorerLab />)
  await s.click("Hepsini seç")
  expect(s.get(".lab-fexp .m-fx-count")?.textContent).toBe("4 / 4 seçili")
  await s.press("Delete", item(s, "plan"))
  expect(s.get(".lab-fexp .m-fx-count")?.textContent).toBe("0 öğe")
  expect(s.sees("silindi")).toBe(true)
  await s.click("Geri yükle")
  expect(item(s, "plan")).toBeTruthy()
  s.dispose()
})

// Enter on a folder opens it (bind:folder follows); an empty folder shows our `empty` node.
test("klasör açılır, boş klasör bizim düğümümüzü gösterir", async () => {
  const s = renderTest(() => <FileExplorerLab />)
  await s.press("Enter", item(s, "empty"))
  await s.flush()
  expect(s.sees("Klasör: Boş kutu")).toBe(true)
  expect(s.get(".lab-fexp .lab-fexp-empty")).toBeTruthy()
  s.dispose()
})
