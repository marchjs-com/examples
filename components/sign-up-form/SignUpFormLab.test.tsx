// Tests for SignUpFormLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SignUpFormLab />) mounts the Lab and returns a handle `s`.
// - s.type("password", "…") types into the field named "password" (a label or placeholder works too); s.submit()
//   submits the form; s.click("text") clicks what shows that text; s.wait(() => …) waits for async hooks.
// - The rules are `.m-signup-rule` items; a met one has the class `is-met`. The card has the Lab's class `lab-signup`.
// To adapt them: copy one test and change what you type or expect.
import { test, expect, renderTest } from "march/testing"
import { SignUpFormLab } from "./SignUpFormLab.tsx"

const met = (s: ReturnType<typeof renderTest>) => s.all(".lab-signup .m-signup-rule.is-met").length

// The ready rules tick while typing (minLength 10 → "At least 10 characters").
test("kurallar yazarken işaretlenir", async () => {
  const s = renderTest(() => <SignUpFormLab />)
  await s.type("password", "abc")
  expect(met(s)).toBe(1)
  await s.type("password", "abcdefgh12!")
  expect(met(s)).toBe(4)
})

// Our own rules replace the ready ones.
test("kendi kurallarım", async () => {
  const s = renderTest(() => <SignUpFormLab />)
  await s.click("Kendi kurallarım")
  await s.type("password", "lab123")
  expect(s.all(".lab-signup .m-signup-rule").length).toBe(2)
  expect(met(s)).toBe(2)
})

// Without the consent nothing is sent; with it (and a matching confirm) onSubmit gets the values.
test("onay ve eşleşen parola ile kayıt", async () => {
  const s = renderTest(() => <SignUpFormLab />)
  await s.type("password", "abcdefgh12!")
  await s.type("confirm", "abcdefgh12!")
  await s.submit()
  expect(s.sees("onSubmit")).toBe(false)
  // tick the consent box the way a click does: checked, then a change event
  const box = s.get('.lab-signup input[name="consent"]') as HTMLInputElement
  box.checked = true
  box.dispatchEvent(new Event("change", { bubbles: true }))
  await s.flush()
  await s.submit()
  await s.wait(() => s.sees("onSuccess"))
  expect(s.sees("onSubmit Lab Kullanıcısı <lab@ornek.com> · onSuccess")).toBe(true)
})
