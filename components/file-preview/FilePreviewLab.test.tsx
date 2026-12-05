// Tests for FilePreviewLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <FilePreviewLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - Reading a file is asynchronous, so the tests wait for the view: s.wait(() => s.get(selector)).
// - The main preview has our class `lab-fprev`: `.m-fp-name` is the file name in its header, `.m-fp-text` a text
//   view, `.m-fp-table` a CSV table; our palette previewer draws `.lab-swatches`.
// - s.click("text") clicks a button by its text; s.sees(text) checks the page.
// To adapt them: copy one test, pick another source button, change the expected text.
import { test, expect, renderTest } from "march/testing"
import { FilePreviewLab } from "./FilePreviewLab.tsx"

// The note opens as text with its name in the header; our onDownload runs instead of saving.
test("metin görünümü ve kendi indirme kancamız", async () => {
  const s = renderTest(() => <FilePreviewLab />)
  await s.wait(() => s.get(".lab-fprev .m-fp-text"))
  expect(s.get(".lab-fprev .m-fp-name")?.textContent).toBe("notlar.md")
  await s.click("İndir")
  expect(s.sees("Son: indirildi notlar.md")).toBe(true)
  // the small preview keeps its header but has no Download button (download={false})
  expect(s.get(".lab-fprev-mini .m-fp-head button")).toBe(null)
  s.dispose()
})

// rows={5} and maxText={200}: the table stops at five rows, the long text is cut; both say so with our labels.
test("satır ve metin sınırları", async () => {
  const s = renderTest(() => <FilePreviewLab />)
  await s.click("Tablo")
  await s.wait(() => s.get(".lab-fprev .m-fp-table"))
  expect(s.all(".lab-fprev .m-fp-table [role=row]").length).toBe(6)
  expect(s.sees("İlk 5 satır")).toBe(true)
  await s.click("Uzun")
  await s.wait(() => s.sees("gösteriliyor"))
  s.dispose()
})

// Our previewer draws the palette; a broken file shows labels.failed; no file shows labels.empty.
test("kendi önizleyicimiz, hata ve boş durum", async () => {
  const s = renderTest(() => <FilePreviewLab />)
  await s.click("Palet")
  await s.wait(() => s.get(".lab-fprev .lab-swatches"))
  expect(s.all(".lab-fprev .lab-swatches [role=img]").length).toBe(4)
  await s.click("Bozuk")
  await s.wait(() => s.sees("Okunamadı"))
  await s.click("Yok")
  await s.wait(() => s.sees("Dosya seçilmedi"))
  s.dispose()
})
