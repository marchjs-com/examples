// Tests for PopconfirmLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <PopconfirmLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update. The panel lives in a layer (a Portal), and the screen looks there too.
// - s.press("Escape") sends a key to the focused element; s.wait(() => …) waits until something is true.
// - The panel has the Lab's class `lab-pop-panel`.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { PopconfirmLab } from "./PopconfirmLab.tsx"

// The trigger opens the question; Confirm runs the async hook and closes the panel.
test("onaylayınca çalışır ve kapanır", async () => {
  const s = renderTest(() => <PopconfirmLab />)
  await s.click("Arşivi temizle")
  expect(s.sees("Arşiv temizlensin mi?")).toBe(true)
  expect(s.sees("30 günden eski 128 ileti silinir.")).toBe(true)
  await s.click("Temizle")
  await s.wait(() => s.sees("son: temizlendi"), { timeout: 3000 })
  await s.wait(() => !s.get(".lab-pop-panel"))
  expect(s.sees("Açık: hayır")).toBe(true)
})

// Escape cancels with its reason; bind:open opens it from outside.
test("Escape vazgeçer, dışarıdan açılır", async () => {
  const s = renderTest(() => <PopconfirmLab />)
  await s.click("Dışarıdan aç")
  expect(s.get(".lab-pop-panel")).toBeTruthy()
  await s.press("Escape", s.get(".lab-pop-panel button"))
  expect(s.sees("vazgeçildi (escape)")).toBe(true)
  expect(s.get(".lab-pop-panel")).toBe(null)
})

// A failing server: the panel stays open with "Temizlenemedi: bağlantı yok".
test("hata panelde kalır", async () => {
  const s = renderTest(() => <PopconfirmLab />)
  await s.click("Sunucu hata versin")
  await s.click("Arşivi temizle")
  await s.click("Temizle")
  await s.wait(() => s.sees("Temizlenemedi: bağlantı yok"), { timeout: 3000 })
  expect(s.get(".lab-pop-panel")).toBeTruthy()
})
