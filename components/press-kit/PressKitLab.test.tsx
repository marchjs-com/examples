// Tests for PressKitLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <PressKitLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-press`. s.dispose() removes the Lab at the end.
// - The kit has no clock and no network: everything it shows comes from the Lab's props, so the tests are the same
//   on every machine. Copy buttons are only checked by their text (pressing them would touch the clipboard).
// - s.click("text") clicks a button by its text or accessible name; s.type("Ad", …) types into the field named "Ad".
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { PressKitLab } from "./PressKitLab.tsx"

// labels.title writes the heading; each logo, colour and the contact appear in their own section.
test("başlık ve bölümler", async () => {
  const s = renderTest(() => <PressKitLab />)
  await s.flush()
  expect(s.get(".lab-press .m-press-title")?.textContent).toBe("Pusula basın kiti")
  expect(s.all(".lab-press .m-press-logo").length).toBe(3)
  expect(s.all(".lab-press .m-press-color").length).toBe(2)
  // each code is a copy button showing the code itself
  expect(s.all(".lab-press .m-press-code").map((b) => b.textContent)).toContain("#2E8B57")
  expect(s.sees("Derya Kılınç")).toBe(true)
  s.dispose()
})

// about as { short, long }: the Short / Long switch shows the long text; "Tek metin" removes the switch.
test("kısa ve uzun tanıtım metni", async () => {
  const s = renderTest(() => <PressKitLab />)
  await s.flush()
  expect(s.get(".lab-press .m-press-about")?.textContent).toContain("harita uygulamasıdır")
  await s.click("Uzun")
  await s.flush()
  expect(s.get(".lab-press .m-press-about")?.textContent).toContain("2024'te Bursa'da")
  await s.click("Tek metin")
  await s.flush()
  expect(s.get(".lab-press .is-about .m-segmented")).toBe(null)
  s.dispose()
})

// name is live: typing a new name renames the heading through labels.title; the download button stays.
test("ad değişince başlık değişir", async () => {
  const s = renderTest(() => <PressKitLab />)
  await s.flush()
  await s.type("Ad", "Rota")
  await s.flush()
  expect(s.get(".lab-press .m-press-title")?.textContent).toBe("Rota basın kiti")
  expect(s.sees("Tümünü indir")).toBe(true)
  s.dispose()
})
