// Tests for FieldResetLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <FieldResetLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) returns an element; s.click(element or text) clicks like a user and waits for the view to update;
//   s.sees(text) says whether the page shows a text (toasts too: they are in the page's body).
// - The buttons carry the Lab's classes `lab-zoom-reset` and `lab-margin-reset`; a hidden one has the class `is-idle`
//   (room kept) or the `hidden` attribute (reserve off).
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { FieldResetLab } from "./FieldResetLab.tsx"

// The zoom starts away from its default: the button shows, named and tipped by our labels.
test("varsayılandan farklıyken düğme görünür", async () => {
  const s = renderTest(() => <FieldResetLab />)
  const btn = s.get(".lab-zoom-reset")!
  expect(btn.classList.contains("is-idle")).toBe(false)
  expect(btn.getAttribute("aria-label")).toBe("Yakınlaştırma varsayılana dönsün")
  expect(btn.getAttribute("title")).toBe("Varsayılan: %100")
  s.dispose()
})

// A press writes the default, reports onReset with the old value, and offers Undo in a toast.
test("sıfırlama varsayılanı yazar ve geri al sunar", async () => {
  const s = renderTest(() => <FieldResetLab />)
  await s.click(s.get(".lab-zoom-reset")!)
  await s.flush()
  expect(s.sees("Yakınlaştırma: 100")).toBe(true)
  expect(s.sees("sıfırlandı: 150 → 100")).toBe(true)
  // the Undo toast lives in the page's toast layer (a portal outside the Lab), so we read the whole document
  await s.wait(() => (document.body.textContent ?? "").includes("Yakınlaştırma varsayılana döndü"))
  const undo = [...document.querySelectorAll("button")].find((b) => b.textContent?.trim() === "Geri al")
  undo?.click()
  await s.flush()
  expect(s.sees("Yakınlaştırma: 150")).toBe(true)
  s.dispose()
})

// Our own equality: 22.4 mm is not within half a millimetre of 20, so the button shows; a press makes it 20.
test("kendi eşitliğimiz ve biçimimiz", async () => {
  const s = renderTest(() => <FieldResetLab />)
  const btn = s.get(".lab-margin-reset")!
  // the tip is in the page's language ("Reset to: 20 mm" / "Şuna sıfırla: 20 mm"); our format makes "20 mm"
  expect(btn.getAttribute("title")!.includes("20 mm")).toBe(true)
  await s.click(btn)
  await s.flush()
  expect(s.sees("kenar: 20")).toBe(true)
  expect(s.get(".lab-margin-reset")!.classList.contains("is-idle")).toBe(true)
  s.dispose()
})

// Locking disables the button; reserve off hides it with the `hidden` attribute instead of keeping its room.
test("kilit ve yer tutma", async () => {
  const s = renderTest(() => <FieldResetLab />)
  await s.click("Kilitle")
  await s.flush()
  expect((s.get(".lab-margin-reset") as HTMLButtonElement).disabled).toBe(true)
  await s.click("Kilidi aç")
  await s.click(s.get(".lab-margin-reset")!)
  await s.click("Yer tutmasın")
  await s.flush()
  expect(s.get(".lab-margin-reset")!.hasAttribute("hidden")).toBe(true)
  s.dispose()
})
