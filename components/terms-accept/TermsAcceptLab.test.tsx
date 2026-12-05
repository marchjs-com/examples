// Tests for TermsAcceptLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TermsAcceptLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element with that text or accessible name (or a CSS selector) and waits for the view.
// - s.wait(() => condition) waits until something is true (the end of the text is seen asynchronously).
// - The first panel gets the Lab's class `lab-terms`; it has `is-read` once the end was seen and `is-accepted` after.
// The Lab's clock is fixed (now={() => NOW}) and its motion is "none", so scrolling to the end is instant.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { TermsAcceptLab } from "./TermsAcceptLab.tsx"

const accept = (s: ReturnType<typeof renderTest>) => s.get(".lab-terms .m-terms-accept") as HTMLButtonElement

// Locked at first, with our own hint text; "Sona git" scrolls to the end and unlocks.
test("sona gidince onay açılır", async () => {
  const s = renderTest(() => <TermsAcceptLab />)
  expect(accept(s).disabled).toBe(true)
  expect(s.sees("Onaylamak için sonuna kadar oku.")).toBe(true)
  await s.click("Sona git")
  await s.wait(() => s.get(".lab-terms")?.classList.contains("is-read"))
  expect(accept(s).disabled).toBe(false)
})

// Accept calls onAccept with the version and shows our own accepted note.
test("onay sürümle bildirilir", async () => {
  const s = renderTest(() => <TermsAcceptLab />)
  await s.click("Sona git")
  await s.wait(() => !accept(s).disabled)
  await s.click("Onaylıyorum")
  await s.flush()
  expect(s.sees("Son istek: kabul 4")).toBe(true)
  expect(s.sees("tarihinde onaylandı")).toBe(true)
})

// requireScroll off: Accept is open at once; the other hooks have their buttons.
test("okuma serbest ve diğer düğmeler", async () => {
  const s = renderTest(() => <TermsAcceptLab />)
  await s.click("Okuma zorunlu")
  await s.flush()
  await s.click("Yazdır")
  expect(s.sees("Son istek: yazdır")).toBe(true)
  await s.click("Kabul etmiyorum")
  expect(s.sees("Son istek: red")).toBe(true)
})

// The second panel starts accepted (a ticked box); unticking reports false through onChange.
test("onay kutusu başta işaretli", async () => {
  const s = renderTest(() => <TermsAcceptLab />)
  const box = s.get(".lab-terms-box input[type=checkbox]") as HTMLInputElement
  expect(box.checked).toBe(true)
  await s.click(box)
  await s.flush()
  expect(s.sees("Son istek: kutu: false")).toBe(true)
})
