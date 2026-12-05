// Tests for MagicLinkWaitLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <MagicLinkWaitLab />) mounts the Lab; s.click("text") clicks what shows that text (or has it as
//   its accessible name); s.wait(() => …) waits for async work; s.sees(text) checks what is shown.
// - The countdown reads the Lab's own clock ("+30 sn"), so no test waits for real seconds.
// To adapt them: copy one test and change what you click or expect.
import { test, expect, renderTest } from "march/testing"
import { MagicLinkWaitLab } from "./MagicLinkWaitLab.tsx"

// The address is in the sentence; the app without href runs onOpenApp.
test("adres ve uygulama düğmesi", async () => {
  const s = renderTest(() => <MagicLinkWaitLab />)
  expect(s.get(".lab-magic .m-auth-email")?.textContent).toBe("lab@ornek.com")
  await s.click("Uygulama")
  expect(s.sees("onOpenApp app")).toBe(true)
})

// Resend waits for our clock, then calls onResend.
test("geri sayım sonrası yeniden gönder", async () => {
  const s = renderTest(() => <MagicLinkWaitLab />)
  expect(s.sees("30 sn sonra yeniden")).toBe(true)
  await s.click("+30 sn")
  await s.click("Yeniden yolla")
  await s.wait(() => s.sees("onResend"))
  expect(s.sees("onResend")).toBe(true)
})

// `confirmed` from outside shows the success state, then onConfirmed runs.
test("açıldı sayılınca başarı", async () => {
  const s = renderTest(() => <MagicLinkWaitLab />)
  await s.click("Açıldı say")
  expect(s.sees("Laboratuvardasın")).toBe(true)
  await s.wait(() => s.sees("onConfirmed"))
  expect(s.sees("onConfirmed")).toBe(true)
})
