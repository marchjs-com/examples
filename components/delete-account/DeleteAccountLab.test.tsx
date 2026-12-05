// Tests for DeleteAccountLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <DeleteAccountLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element with that text or accessible name (or a CSS selector) and waits for the view.
// - s.type(element, text) types like a user; s.flush() lets pending updates settle; s.confirm() presses OK in the
//   open dialog.
// - The panel gets the Lab's class `lab-delete`; it has `is-scheduled` during the grace period.
// The Lab's clock is fixed (now={() => NOW}), so "days left" never depends on the day the tests run.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { DeleteAccountLab } from "./DeleteAccountLab.tsx"

const field = (s: ReturnType<typeof renderTest>) => s.get(".lab-delete .m-del-type") as HTMLInputElement

// The danger button stays locked until our word is typed (any case).
test("onay sözcüğü düğmeyi açar", async () => {
  const s = renderTest(() => <DeleteAccountLab />)
  const submit = () => s.get(".lab-delete .m-del-submit") as HTMLButtonElement
  expect(submit().disabled).toBe(true)
  await s.type(field(s), "KAPAT")
  await s.flush()
  expect(submit().disabled).toBe(false)
})

// With the confirm dialog off, the button calls onDelete with the reason and the feedback; the grace state follows.
test("silme isteği ve bekleme süresi", async () => {
  const s = renderTest(() => <DeleteAccountLab />)
  await s.click("Son onay: açık")
  await s.click("Sıkıldım")
  await s.type(s.get(".lab-delete textarea") as HTMLTextAreaElement, "Teşekkürler")
  await s.type(field(s), "kapat")
  await s.click(".lab-delete .m-del-submit")
  await s.flush()
  expect(s.sees("Son istek: sil · Sıkıldım · Teşekkürler")).toBe(true)
  expect(s.get(".lab-delete")?.classList.contains("is-scheduled")).toBe(true)
  expect(s.sees("14 gün var")).toBe(true)
})

// The confirm dialog asks once more; OK runs the hook.
test("son onay penceresi", async () => {
  const s = renderTest(() => <DeleteAccountLab />)
  await s.type(field(s), "kapat")
  await s.click(".lab-delete .m-del-submit")
  await new Promise((r) => setTimeout(r, 50))
  await s.confirm()
  await s.flush()
  expect(s.sees("Son istek: sil · - · -")).toBe(true)
})

// The server's date shows the grace state; our undo label runs onCancelDeletion and brings the form back.
test("sunucu tarihi ve vazgeçme", async () => {
  const s = renderTest(() => <DeleteAccountLab />)
  await s.click("Sunucu: 3 gün sonra silinecek")
  await s.flush()
  expect(s.sees("3 gün var")).toBe(true)
  await s.click("Vazgeçtim, kalsın")
  await s.flush()
  expect(s.sees("Son istek: vazgeç")).toBe(true)
  expect(s.get(".lab-delete")?.classList.contains("is-scheduled")).toBe(false)
})
