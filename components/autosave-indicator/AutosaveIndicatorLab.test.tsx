// Tests for AutosaveIndicatorLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <AutosaveIndicatorLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click(text) clicks a button by its text; s.type(label, text) types; s.wait(() => condition) waits for something
//   async (the helper saves after 100 ms); s.get(selector) returns one element; s.sees(text) looks for a text.
// - Each state is a `.m-autosave-face` with its text in `.m-autosave-text`; the root carries `is-<state>`.
// - The Lab's clock is fixed (June 15, 12:00) and moved by the "+1 dakika" button, so the times never depend on the
//   day the tests run.
// To adapt them: copy one test, change the state you pick and the expected text.
import { test, expect, renderTest } from "march/testing"
import { AutosaveIndicatorLab } from "./AutosaveIndicatorLab.tsx"

const shown = (s: ReturnType<typeof renderTest>, cls: string) =>
  [...s.get(`.${cls}`)!.querySelectorAll(".m-autosave-face")].filter((f) => !f.classList.contains("is-leaving")).map((f) => f.querySelector(".m-autosave-text")?.textContent).join("|")

// labels.saved gets the relative time; it follows the injected clock.
test("kaydedildi zamanı saate göre yazılır", async () => {
  const s = renderTest(() => <AutosaveIndicatorLab />)
  await s.click("saved")
  // the relative part ("2 dakika önce", "2 minutes ago") is in the page's language, so we check our frame around it
  // and that it changes when the clock moves
  const before = shown(s, "lab-props")
  expect(before.startsWith("Kaydedildi (") && before.endsWith(")")).toBe(true)
  await s.click("+1 dakika")
  expect(shown(s, "lab-props") !== before).toBe(true)
})

// The error state shows our text and the Retry button (labels.retry); it calls onRetry.
test("hata durumunda yeniden dene", async () => {
  const s = renderTest(() => <AutosaveIndicatorLab />)
  await s.click("error")
  expect(shown(s, "lab-props")).toBe("Kaydedilemedi!")
  await s.click("Tekrar")
  expect(s.sees("Yeniden deneme: 1")).toBe(true)
  expect(shown(s, "lab-props")).toBe("Yazılıyor…")
})

// The other states with our labels.
test("değişti ve çevrimdışı", async () => {
  const s = renderTest(() => <AutosaveIndicatorLab />)
  await s.click("dirty")
  expect(shown(s, "lab-props")).toBe("Değişiklik var")
  await s.click("offline")
  expect(shown(s, "lab-props")).toBe("Çevrimdışı")
  expect(s.get(".lab-props")?.classList.contains("is-offline")).toBe(true)
})

// The helper: typing makes it dirty, then it saves by itself (compact: the text is the tooltip).
test("yardımcı kendiliğinden kaydeder", async () => {
  const s = renderTest(() => <AutosaveIndicatorLab />)
  await s.type("Metin", "Taslak 2")
  expect(s.get(".lab-helper")?.classList.contains("is-dirty")).toBe(true)
  await s.wait(() => s.get(".lab-helper")?.classList.contains("is-saved") === true)
  // compact: the state's text (in the page's language) is the tooltip
  expect(!!s.get(".lab-helper")?.getAttribute("title")).toBe(true)
})
