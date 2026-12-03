import { test, expect, renderTest } from "march/testing"
import { CropBoxLab } from "./CropBoxLab.tsx"

// Tests for CropBoxLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the auto-straighten button, the aspect presets, the circle shape hiding the presets, and the locked
// state (disabled buttons and a frame the arrow keys cannot move).
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or presses keys.
// - renderTest(() => <CropBoxLab />): renders the component off screen and returns a screen driver `s`.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.find(text) returns the element that shows a text (or null); s.sees(text) is true when it is on screen.
// - s.press(key, target) sends a key press to an element; s.get(selector) is querySelector.
// - expect(x).toBe(y), not.toBe(y), toBeTruthy…: the assertions, as in Jest or Vitest.

// Proves the straighten button: the photo is tilted 5 degrees, so the readout starts at "açı: 0.0°" (the frame's angle).
// After "Ufku düzle" the angle is no longer 0.0 and one move is finished (onCommit counted it).
test("Ufku düzle eğik fotoğrafı düzeltir", async () => {
  const s = renderTest(() => <CropBoxLab />)
  await s.click("Ufku düzle")
  expect(s.sees("açı: 0.0°")).toBe(false)
  expect(s.sees("bitti: 1")).toBe(true)
})

// Proves the presets write the aspect back: choosing "Kare" (square) makes the bound aspect 1, shown as "oran: 1".
test("Kare oranı seçilince oran yazısı 1 olur", async () => {
  const s = renderTest(() => <CropBoxLab />)
  await s.click("Kare")
  expect(s.sees("oran: 1")).toBe(true)
})

// Proves the circle rule: the "Sinema" (cinema) preset is there for a rectangle and gone once the shape is a circle.
test("Daire biçiminde hazır oranlar gizlenir", async () => {
  const s = renderTest(() => <CropBoxLab />)
  expect(s.find("Sinema")).not.toBe(null)
  await s.click("Daire")
  expect(s.find("Sinema")).toBe(null)
})

// Proves the lock: with the switch on, the "Baştan" (reset) button is disabled and an arrow key on the frame does not
// move it, so no move was finished ("bitti: 0").
test("kilitliyken düğmeler devre dışı, oklar çerçeveyi taşımaz", async () => {
  const s = renderTest(() => <CropBoxLab />)
  await s.click(s.find("Kilitle")!.closest("label")!.querySelector("[role=switch]")!)
  expect(s.find("Baştan")?.closest("button")?.hasAttribute("disabled")).toBe(true)
  await s.press("ArrowRight", s.get(".m-cb-frame"))
  expect(s.sees("bitti: 0")).toBe(true)
})
