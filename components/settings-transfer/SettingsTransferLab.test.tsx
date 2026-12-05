// Tests for SettingsTransferLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SettingsTransferLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.wait(ms) lets the pretend apply (30 ms) finish.
// - s.all(selector) lists elements: each comparison row is `.m-stransfer-row` with `data-key` = the setting's key;
//   s.sees(text) says whether the page shows a text.
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SettingsTransferLab } from "./SettingsTransferLab.tsx"

const keys = (s: { all(sel: string): Element[] }) => s.all(".lab-transfer .m-stransfer-row").map((r) => r.getAttribute("data-key")).join(",")

// A good import: one row per differing key, all ticked; Apply hands the result to onApply.
test("iyi dosya karşılaştırılır ve uygulanır", async () => {
  const s = renderTest(() => <SettingsTransferLab />)
  await s.click("İyi dosya")
  await s.flush()
  expect(keys(s)).toBe("units,map,voice,avoidTolls,zoom")
  expect(s.sees("5/5 seçili")).toBe(true)
  expect(s.sees("karşılaştırıldı: units/change, map/change, voice/change, avoidTolls/add, zoom/change")).toBe(true)
  await s.click("5 değişikliği uygula")
  await s.wait(100)
  expect(s.sees("uygulandı: units, map, voice, avoidTolls, zoom")).toBe(true)
  expect(s.sees("5 ayar güncellendi")).toBe(true)
  s.dispose()
})

// A file with problems: the wrong type and the unknown key are listed and skipped; the keys it lacks are removals.
test("sorunlu dosya: atlananlar ve kaldırılanlar", async () => {
  const s = renderTest(() => <SettingsTransferLab />)
  await s.click("Sorunlu dosya")
  await s.flush()
  expect(s.sees("2 anahtar atlandı")).toBe(true)
  expect(s.sees("Birim: string bekleniyordu, number geldi")).toBe(true)
  expect(s.sees("speedCams bilinmiyor, atlandı")).toBe(true)
  expect(keys(s)).toBe("map,voice,zoom")
  expect(s.sees("1/3 seçili")).toBe(true)
  await s.click("Kaldırılanları gizle")
  await s.flush()
  expect(keys(s)).toBe("map")
  s.dispose()
})

// Broken JSON is an error; allowUnknown takes the unknown key as a new one.
test("bozuk JSON ve bilinmeyen anahtar", async () => {
  const s = renderTest(() => <SettingsTransferLab />)
  await s.click("Bozuk dosya")
  await s.flush()
  expect(s.sees("JSON okunamadı")).toBe(true)
  await s.click("Bilinmeyeni al")
  await s.click("Sorunlu dosya")
  await s.flush()
  expect(keys(s).includes("speedCams")).toBe(true)
  s.dispose()
})

// Export goes through onExport (which returns false here, so nothing is downloaded).
test("dışa aktarma kancası", async () => {
  const s = renderTest(() => <SettingsTransferLab />)
  await s.click("Dosyaya yaz")
  await s.flush()
  expect(s.sees("dışa aktarıldı: harita-ayarlari.json")).toBe(true)
  s.dispose()
})
