// Tests for VerifyEmailLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <VerifyEmailLab />) mounts the Lab; s.all(".m-otp input") are the code boxes.
// - We paste a code the way the browser does: a "paste" event with clipboardData on the first box.
// - s.click("text") clicks what shows that text; s.wait(() => …) waits for the async hooks.
// To adapt them: copy one test and change the code or the text you expect.
import { test, expect, renderTest } from "march/testing"
import { VerifyEmailLab } from "./VerifyEmailLab.tsx"

const paste = (s: ReturnType<typeof renderTest>, text: string) => {
  const e = new Event("paste", { bubbles: true, cancelable: true }) as Event & { clipboardData: unknown }
  e.clipboardData = { getData: () => text }
  s.all(".lab-verify .m-otp input")[0]!.dispatchEvent(e)
}

// The right code (letters are made capitals) verifies; onVerified follows the success mark.
test("doğru kod", async () => {
  const s = renderTest(() => <VerifyEmailLab />)
  paste(s, "lab123")
  await s.click("Kodu dene")
  await s.wait(() => s.sees("onVerified"), { timeout: 2000 })
  expect(s.sees("onVerify LAB123 · onVerified")).toBe(true)
})

// A wrong code: the Alert says why and the boxes are empty again.
test("yanlış kod kutuları boşaltır", async () => {
  const s = renderTest(() => <VerifyEmailLab />)
  paste(s, "AAAAAA")
  await s.click("Kodu dene")
  await s.wait(() => s.get(".lab-verify .m-auth-error") != null)
  expect(s.sees("Lab kodu LAB123")).toBe(true)
  expect(s.all(".lab-verify .m-otp input").every((b) => (b as HTMLInputElement).value === "")).toBe(true)
})

// The countdown reads our clock: after 30 s the resend button works.
test("yeniden gönder", async () => {
  const s = renderTest(() => <VerifyEmailLab />)
  expect(s.sees("30 sn sonra yeni kod")).toBe(true)
  await s.click("+15 sn")
  await s.click("+15 sn")
  await s.click("Yeni kod")
  await s.wait(() => s.sees("onResend"))
  expect(s.sees("onResend")).toBe(true)
})
