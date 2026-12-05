// Tests for SignInFormLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SignInFormLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.type("password", "…") finds a field by its label, placeholder or name and types into it; s.submit() submits the
//   form; s.click("text") clicks what shows that text (or has it as its accessible name).
// - s.wait(() => …) waits until the condition holds (the hooks are async); s.sees(text) says whether a text is shown.
// - The card has the Lab's class `lab-signin`; the hook's error is in `.m-auth-error`.
// To adapt them: copy one test, change the field you type into or the text you expect.
import { test, expect, renderTest } from "march/testing"
import { SignInFormLab } from "./SignInFormLab.tsx"

// The right password reaches onSubmit with the starting e-mail and "remember" ticked; onSuccess follows.
test("doğru parola ile giriş", async () => {
  const s = renderTest(() => <SignInFormLab />)
  await s.type("password", "laboratuvar")
  await s.submit()
  await s.wait(() => s.sees("onSuccess"))
  expect(s.sees("onSubmit lab@ornek.com hatırla=true · onSuccess")).toBe(true)
})

// A wrong password: the rejection's message is shown in the Alert.
test("yanlış parola uyarıda görünür", async () => {
  const s = renderTest(() => <SignInFormLab />)
  await s.type("password", "yanlış")
  await s.submit()
  await s.wait(() => s.get(".lab-signin .m-auth-error") != null)
  expect(s.get(".lab-signin .m-auth-error")?.textContent?.includes("Lab parolası yanlış")).toBe(true)
})

// A provider button runs onProvider with its id; labels.continueWith wrote its text.
test("sağlayıcı düğmesi", async () => {
  const s = renderTest(() => <SignInFormLab />)
  await s.click("GitHub ile gir")
  await s.wait(() => s.sees("onProvider github"))
  expect(s.sees("onProvider github")).toBe(true)
})

// "Kilitle" turns on disabled: the submit button cannot be pressed.
test("kilitli form", async () => {
  const s = renderTest(() => <SignInFormLab />)
  await s.click("Kilitle")
  await s.flush()
  expect((s.get(".lab-signin .m-signin-submit") as HTMLButtonElement).disabled).toBe(true)
})
