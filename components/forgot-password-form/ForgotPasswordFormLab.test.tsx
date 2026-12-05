// Tests for ForgotPasswordFormLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ForgotPasswordFormLab />) mounts the Lab; s.submit() submits its form; s.click("text") clicks
//   what shows that text; s.wait(() => …) waits for the async hooks; s.sees(text) checks what is shown.
// - The countdown reads the Lab's own clock: "+10 sn" moves it, so no test waits for real seconds.
// To adapt them: copy one test and change what you click or expect.
import { test, expect, renderTest } from "march/testing"
import { ForgotPasswordFormLab } from "./ForgotPasswordFormLab.tsx"

const resend = (s: ReturnType<typeof renderTest>) => s.get(".lab-forgot .m-auth-resend") as HTMLButtonElement

// Sending moves to the second step and shows the address.
test("gönderince ikinci adım", async () => {
  const s = renderTest(() => <ForgotPasswordFormLab />)
  await s.submit()
  await s.wait(() => s.sees("adım sent"))
  expect(s.get(".lab-forgot .m-auth-email")?.textContent).toBe("lab@ornek.com")
})

// The cooldown counts down with the Lab's clock, then resend calls onResend.
test("geri sayım ve yeniden gönder", async () => {
  const s = renderTest(() => <ForgotPasswordFormLab />)
  await s.submit()
  await s.wait(() => resend(s) != null)
  expect(resend(s).textContent).toBe("20 sn bekle")
  await s.click("+10 sn")
  expect(resend(s).textContent).toBe("10 sn bekle")
  await s.click("+10 sn")
  await s.click("Bir daha yolla")
  await s.wait(() => s.sees("onResend lab@ornek.com"))
  expect(s.sees("onResend lab@ornek.com")).toBe(true)
})

// The back link runs onBack.
test("girişe dön", async () => {
  const s = renderTest(() => <ForgotPasswordFormLab />)
  await s.click("Girişe dön")
  expect(s.sees("onBack")).toBe(true)
})
