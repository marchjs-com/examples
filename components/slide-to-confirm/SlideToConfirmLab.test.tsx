// Tests for SlideToConfirmLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SlideToConfirmLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - The keyboard is the easiest way to slide in a test: s.focus(thumb) focuses the slider, s.press("End") moves it to
//   the end, s.press("Enter") confirms (Enter does nothing before the threshold).
// - s.wait(() => …) waits until something is true; s.sees(text) says whether the page shows a text.
// - The track gets the Lab's class `lab-slide`; its state is a class: is-idle, is-busy, is-done, is-error; the thumb
//   is `.m-slide-thumb` (role slider, aria-valuenow 0–100).
// To adapt them: copy one test, change the key you press or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SlideToConfirmLab } from "./SlideToConfirmLab.tsx"

const thumbOf = (s: ReturnType<typeof renderTest>) => s.get(".lab-slide .m-slide-thumb") as HTMLElement

// End, then Enter: onConfirm runs (a promise) and the track says "Onaylandı".
test("sona kaydırıp Enter onaylar", async () => {
  const s = renderTest(() => <SlideToConfirmLab />)
  const thumb = thumbOf(s)
  await s.focus(thumb)
  await s.press("Enter", thumb)
  expect(s.sees("Son: —")).toBe(true)
  await s.press("End", thumb)
  expect(thumb.getAttribute("aria-valuetext")).toBe("Hazır, Enter'a bas")
  await s.press("Enter", thumb)
  await s.wait(() => s.sees("Onaylandı"), { timeout: 3000 })
  expect(s.sees("Son: onaylandı")).toBe(true)
})

// A failing server: the error text (labels.error) shows and the thumb comes back to the start.
test("hata gösterilir, başparmak geri gelir", async () => {
  const s = renderTest(() => <SlideToConfirmLab />)
  await s.click("Sunucu hata versin")
  const thumb = thumbOf(s)
  await s.focus(thumb)
  await s.press("End", thumb)
  await s.press("Enter", thumb)
  await s.wait(() => s.sees("Olmadı: stok bitti"), { timeout: 3000 })
  await s.wait(() => thumb.getAttribute("aria-valuenow") === "0", { timeout: 3000 })
  expect(s.get(".lab-slide")?.classList.contains("is-error")).toBe(true)
})

// The one-step screen-reader button (labels.button) confirms too; the lock disables everything.
test("ekran okuyucu düğmesi ve kilit", async () => {
  const s = renderTest(() => <SlideToConfirmLab />)
  await s.click("Şimdi onayla")
  await s.wait(() => s.sees("Son: onaylandı"), { timeout: 3000 })
  await s.click("Başa al")
  await s.click("Kilitle")
  expect(s.get(".lab-slide")?.classList.contains("is-disabled")).toBe(true)
  expect(thumbOf(s).getAttribute("aria-disabled")).toBe("true")
})
