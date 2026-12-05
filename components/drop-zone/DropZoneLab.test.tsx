// Tests for DropZoneLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <DropZoneLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - Nobody can drag a real file in a test, so we paste instead: a ClipboardEvent("paste") with a DataTransfer that
//   holds Files we build in code (new File([...], "name", { type })) or plain text. The zone listens for paste on
//   itself (paste="zone"), exactly as when a person presses Ctrl + V in it.
// - The zone is `.lab-drop` (our class lands on the zone itself); the callbacks write into the `.lab-drop-log` badge;
//   the zone's own sentence (labels.taken, labels.wrongType…) is in its live region, so s.sees finds it.
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the files you paste or the expected text.
import { test, expect, renderTest } from "march/testing"
import { DropZoneLab } from "./DropZoneLab.tsx"

// Pastes into an element: `fill` puts files or text into the clipboard data first.
const paste = (el: Element, fill: (dt: DataTransfer) => void) => {
  const dt = new DataTransfer()
  fill(dt)
  el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }))
}

// An accepted file reaches onFiles and the zone says so with labels.taken.
test("yapıştırılan dosya alınır", async () => {
  const s = renderTest(() => <DropZoneLab />)
  paste(s.get(".lab-drop")!, (dt) => dt.items.add(new File(["# Alışveriş"], "liste.md", { type: "text/markdown" })))
  await s.flush()
  expect(s.sees("Son: dosya: liste.md")).toBe(true)
  expect(s.sees("1 dosya alındı")).toBe(true)
  s.dispose()
})

// accept and maxSize refuse with the reason: a .exe is the wrong type, a 3 KB text is over the 2 KB limit.
test("yanlış tür ve büyük dosya reddedilir", async () => {
  const s = renderTest(() => <DropZoneLab />)
  paste(s.get(".lab-drop")!, (dt) => dt.items.add(new File(["MZ"], "kurulum.exe", { type: "application/octet-stream" })))
  await s.flush()
  expect(s.sees("Son: ret (type): kurulum.exe")).toBe(true)
  expect(s.sees("kurulum.exe bu alana uymuyor")).toBe(true)
  paste(s.get(".lab-drop")!, (dt) => dt.items.add(new File(["x".repeat(3000)], "uzun.txt", { type: "text/plain" })))
  await s.flush()
  expect(s.sees("Son: ret (size): uzun.txt")).toBe(true)
  s.dispose()
})

// A pasted address goes to onUrl, other text to onText; a disabled zone takes nothing.
test("bağlantı, metin ve devre dışı", async () => {
  const s = renderTest(() => <DropZoneLab />)
  paste(s.get(".lab-drop")!, (dt) => dt.setData("text/plain", "https://marchjs.com"))
  await s.flush()
  expect(s.sees("Son: bağlantı: https://marchjs.com")).toBe(true)
  paste(s.get(".lab-drop")!, (dt) => dt.setData("text/plain", "süt al"))
  await s.flush()
  expect(s.sees("Son: metin: süt al")).toBe(true)
  await s.click("Devre dışı")
  await s.flush()
  expect(s.get(".lab-drop")!.getAttribute("aria-disabled")).toBe("true")
  paste(s.get(".lab-drop")!, (dt) => dt.setData("text/plain", "yumurta"))
  await s.flush()
  expect(s.sees("Son: metin: süt al")).toBe(true)
  s.dispose()
})
