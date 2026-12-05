// Tests for InstallPromptLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <InstallPromptLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - s.click("text") clicks the button that shows that text (or has it as its accessible name) and lets the view update.
// - s.wait(() => …, { timeout }) waits until something is true: the demo install takes a short moment to "finish".
// - s.get(selector) finds an element; the prompts carry the Lab's classes (lab-ip-card, lab-ip-band, lab-ip-btn).
// - s.dispose() removes the Lab, so the next test starts on an empty page.
// They never need a real beforeinstallprompt event: every prompt here runs on `demo`.
// Before each test the remembered "Not now" is forgotten (storage key "install.snoozed"), so a Not now pressed in
// another example cannot hide the card.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { storage } from "march/managers/storage"
import { InstallPromptLab } from "./InstallPromptLab.tsx"

// The card is a region named by labels.title; Install (our label) resolves "accepted" and shows our installed text.
test("kart: yükle, sonuç ve kendi metinleri", async () => {
  storage().local.removeSync("install.snoozed")
  const s = renderTest(() => <InstallPromptLab />)
  expect(s.get(".lab-ip-card")?.getAttribute("aria-label")).toBe("LabNot'u cihazına ekle")
  expect(s.sees("İnternet yokken de açılır")).toBe(true)
  await s.click("Şimdi yükle")
  await s.wait(() => s.sees("Yüklendi! Ana ekrandan açabilirsin."), { timeout: 3000 })
  expect(s.sees("Son: onInstall: accepted")).toBe(true)
  s.dispose()
})

// The iPhone band shows our two steps; "Sonra hatırlat" hides it, calls onDismiss and, with snooze={0}, stores nothing.
test("iPhone şeridi: adımlar ve şimdi değil", async () => {
  storage().local.removeSync("install.snoozed")
  const s = renderTest(() => <InstallPromptLab />)
  expect(s.sees("Alttaki Paylaş düğmesine bas")).toBe(true)
  await s.click("Sonra hatırlat")
  await s.flush()
  expect(s.get(".lab-ip-band")?.hasAttribute("hidden")).toBe(true)
  expect(s.sees("Son: onDismiss: şerit")).toBe(true)
  expect(storage().local.getSync("install.snoozed", 0)).toBe(0)
  s.dispose()
})

// The button variant follows demo live: an Install button, then the iPhone hint instead of a button.
test("düğme çeşidi demo'yu izler", async () => {
  storage().local.removeSync("install.snoozed")
  const s = renderTest(() => <InstallPromptLab />)
  expect(s.get(".lab-ip-btn .m-install-btn")).toBeTruthy()
  await s.click("iPhone")
  await s.flush()
  expect(s.get(".lab-ip-btn .m-install-btn")).toBe(null)
  expect(s.get(".lab-ip-btn .m-install-ios-inline")).toBeTruthy()
  s.dispose()
})
