// Tests for QrCodeLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <QrCodeLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element) clicks like a user and waits until the view has updated.
// - They check what a user or a screen reader can observe: the accessible name, the corner eyes, the fallback text.
//   QrCode's parts (m-qr-card, m-qr-eye, m-qr-band...) are listed in its docs.
import { test, expect, renderTest } from "march/testing"
import { QrCodeLab } from "./QrCodeLab.tsx"

// The card is role="img" and our label names it; a QR code always has three finder "eyes".
test("kod çizilir ve adı okunur", () => {
  const s = renderTest(() => <QrCodeLab />)
  expect(s.get(".lab-qr .m-qr-card")?.getAttribute("aria-label")).toBe("March sitesi")
  expect(s.get(".lab-qr .m-qr-eye")).toBeTruthy()
})

// A 3000-character text does not fit in a QR code: our fallback is shown and onError counted it.
test("sığmayan metin yedek görünümü gösterir", () => {
  const s = renderTest(() => <QrCodeLab />)
  expect(s.get(".lab-fb")?.textContent).toContain("RangeError")
  expect(s.get(".lab-version")?.textContent).toContain("hata 1")
})

// Changing the value encodes again: onCode reports a version for the new text too.
test("değer değişince kod yeniden üretilir", async () => {
  const s = renderTest(() => <QrCodeLab />)
  await s.click(s.get(".lab-change")!)
  expect(s.get(".lab-version")?.textContent).toContain("Sürüm")
})
