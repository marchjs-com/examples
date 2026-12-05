// Tests for ShareSheetLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ShareSheetLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - The Lab starts with native={false}, so our own sheet opens on every device: the tests never depend on the
//   system share sheet (navigator.share), which a test browser may or may not have.
// - The sheet is a Drawer in a layer (a Portal) outside the Lab's root; the screen looks there too, so s.click finds
//   its target buttons by their names and s.sees reads its texts.
// - The callbacks write into the `.lab-share-log` badge; s.dispose() at the end removes the Lab.
// To adapt them: copy one test, change the target you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ShareSheetLab } from "./ShareSheetLab.tsx"

// Our sheet opens with the preview, the link and our targets; an own target runs onShare, then its onSelect.
test("kendi sayfamız açılır, kendi hedefimiz çalışır", async () => {
  const s = renderTest(() => <ShareSheetLab />)
  await s.click("Paylaş")
  await s.wait(() => s.find("Panoya as"))
  expect(s.sees("Laboratuvarı paylaş")).toBe(true)
  expect(s.sees("https://marchjs.com/lab/share-sheet")).toBe(true)
  await s.click("Panoya as")
  await s.flush()
  expect(s.sees("açık: hayır · son: panoya asıldı: March laboratuvarı")).toBe(true)
  s.dispose()
})

// The QR target shows the code with our caption; onShare says "qr".
test("QR kod açılır", async () => {
  const s = renderTest(() => <ShareSheetLab />)
  await s.click("Paylaş")
  await s.wait(() => s.find("QR göster"))
  await s.click("QR göster")
  await s.wait(() => s.get(".m-share-qr"))
  expect(s.sees("Telefonunla tara, bağlantı açılsın")).toBe(true)
  expect(s.sees("son: hedef: qr")).toBe(true)
  s.dispose()
})

// Escape closes the sheet: bind:open is written back and onClose runs. With "Mesaj hedefi" off, builtIn has no sms.
test("Escape kapatır; builtIn mesajı kaldırır", async () => {
  const s = renderTest(() => <ShareSheetLab />)
  await s.click("Mesaj hedefi")
  await s.click("Paylaş")
  await s.wait(() => s.find("E-posta"))
  expect(s.find("Mesaj")).toBe(null)
  await s.press("Escape", document.body)
  await s.flush()
  expect(s.sees("açık: hayır · son: kapandı")).toBe(true)
  s.dispose()
})
