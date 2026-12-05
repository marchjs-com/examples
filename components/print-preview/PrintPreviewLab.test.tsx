// Tests for PrintPreviewLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <PrintPreviewLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - The main preview is `.lab-pp`; each sheet is `.m-pp-sheet` with our labels.page name ("Sayfa 1 / 2"). The bare
//   one is `.lab-pp-bare`. The page count is measured after layout, so the tests wait for it with s.wait(() => …).
// - No real print dialog opens: the Lab's onPrint returns false unless "Gerçekten yazdır" is on, and the tests never
//   turn it on. That is also how you test your own print button.
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { sheetSize } from "march/files"
import { PrintPreviewLab } from "./PrintPreviewLab.tsx"

const sheets = (s: { all(sel: string): Element[] }) => s.all(".lab-pp .m-pp-sheet")

// The short document fits one sheet; the long one is cut into several, each named by labels.page.
test("uzun içerik sayfalara bölünür", async () => {
  const s = renderTest(() => <PrintPreviewLab />)
  await s.wait(() => s.sees("1 sayfa"))
  expect(sheets(s)[0]?.getAttribute("aria-label")).toBe("Sayfa 1 / 1")
  await s.click("Uzun belge")
  await s.wait(() => sheets(s).length > 1, { timeout: 2000 })
  expect(sheets(s)[1]?.getAttribute("aria-label")).toBe(`Sayfa 2 / ${sheets(s).length}`)
  s.dispose()
})

// bind:paper: choosing A5 in the bar writes our signal back and the sheets take the A5 size.
test("kâğıt seçimi bağlanır ve sayfa boyutu değişir", async () => {
  const s = renderTest(() => <PrintPreviewLab />)
  await s.click("A5")
  await s.flush()
  expect(s.sees("kâğıt: a5")).toBe(true)
  await s.wait(() => (sheets(s)[0] as HTMLElement | undefined)?.style.inlineSize === `${sheetSize("a5").width}px`)
  // the bare preview has no bar and no footer
  expect(s.get(".lab-pp-bare .m-pp-bar")).toBe(null)
  expect(s.get(".lab-pp-bare .m-pp-footer")).toBe(null)
  s.dispose()
})

// onPrint returning false stops printing: the hook runs, the page never enters print mode.
test("onPrint false yazdırmayı durdurur", async () => {
  const s = renderTest(() => <PrintPreviewLab />)
  await s.click("Yazdır")
  await s.flush()
  expect(s.sees("son: yazdır istendi (deneme)")).toBe(true)
  expect(document.documentElement.classList.contains("m-pp-printing")).toBe(false)
  s.dispose()
})
