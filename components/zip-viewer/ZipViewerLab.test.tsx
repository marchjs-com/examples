// Tests for ZipViewerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ZipViewerLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - Reading an archive is asynchronous: s.wait(() => …) waits until the listing (or the preview) is there.
// - Each viewer has our class (`lab-zip`, `lab-zip-grid`, `lab-zip-bad`); `.m-zip-sum` is the summary line, the
//   items are FileExplorer's `.m-fx-item` with `data-key` = the entry's path, an opened file is a FilePreview `.m-fp`.
// - s.press(key, element) sends a key as the keyboard would; s.click("text") clicks a button by its text.
// To adapt them: copy one test, change the entry you open or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ZipViewerLab } from "./ZipViewerLab.tsx"

const entry = (s: { get(sel: string): Element | null }, root: string, path: string) => s.get(`.${root} .m-fx-item[data-key="${path}"]`) as HTMLElement

// The archive's name, our summary label and the implied folder "belgeler" at the root.
test("ad, özet ve klasörler", async () => {
  const s = renderTest(() => <ZipViewerLab />)
  await s.wait(() => entry(s, "lab-zip", "beni-oku.md"))
  expect(s.get(".lab-zip .m-zip-name")?.textContent).toBe("lab.zip")
  expect(s.get(".lab-zip .m-zip-sum")?.textContent?.startsWith("3 dosya, açılınca")).toBe(true)
  expect(entry(s, "lab-zip", "belgeler")?.classList.contains("is-folder")).toBe(true)
  s.dispose()
})

// Enter opens a file in the preview; our "Arşive dön" button goes back to the listing.
test("dosyayı açar ve arşive döner", async () => {
  const s = renderTest(() => <ZipViewerLab />)
  await s.wait(() => entry(s, "lab-zip", "beni-oku.md"))
  await s.press("Enter", entry(s, "lab-zip", "beni-oku.md"))
  await s.wait(() => s.get(".lab-zip .m-fp-text"))
  expect(s.get(".lab-zip .m-fp-text")?.textContent).toContain("Laboratuvar arşivi")
  await s.click("Arşive dön")
  await s.wait(() => entry(s, "lab-zip", "beni-oku.md"))
  s.dispose()
})

// preview={false} lists tiles and opens nothing; a text that is not a zip shows our failed label.
test("yalnız liste ve bozuk arşiv", async () => {
  const s = renderTest(() => <ZipViewerLab />)
  await s.wait(() => entry(s, "lab-zip-grid", "veri.json"))
  expect(s.get(".lab-zip-grid .m-fx-body.is-grid")).toBeTruthy()
  await s.press("Enter", entry(s, "lab-zip-grid", "veri.json"))
  await s.flush()
  expect(s.get(".lab-zip-grid .m-fp")).toBe(null)
  await s.wait(() => s.get(".lab-zip-bad")?.textContent?.includes("Bu dosya zip değil ya da bozuk"))
  s.dispose()
})
