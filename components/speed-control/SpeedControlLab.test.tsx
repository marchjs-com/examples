import { test, expect, renderTest } from "march/testing"
import { SpeedControlLab } from "./SpeedControlLab.tsx"

// Tests for SpeedControlLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: a preset driving a player's playback rate, the fine step button, the keyboard shortcuts for stepping
// through presets, number formatting, the pitch and smart-speed switches and the compact trigger's spoken name.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks, presses keys or waits.
// - renderTest(() => <SpeedControlLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.press(key, element): sends a key press to an element, then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input (here a range slider) and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of SpeedControlLab.tsx with the control's own m-speed-* classes.

// Proves the player wiring: choosing the "1.5x" preset (radio button) sets the player's rate, and the "+" fine button adds
// one 0.05 step (1.55x). The text is compared after replacing a decimal comma, so the test does not depend on the locale.
test("hazır hız oynatıcıyı sürer; + düğmesi ince adım ekler", async () => {
  const s = renderTest(() => <SpeedControlLab />)
  const preset = s.all('.lab-player [role="radio"]').find((r: Element) => r.textContent!.replace(",", ".") === "1.5×")!
  await s.click(preset)
  expect(s.sees("oynatıcı 1.5×")).toBe(true)
  await s.click(s.get(".lab-player .m-speed-up")!)
  expect(s.sees("oynatıcı 1.55×")).toBe(true)
})

// Proves keyboard stepping: ">" moves to the next preset (1 to 1.25) and "<" back, onChange counting each move; the custom
// format prints "x1.25" on the checked preset.
test("> ve < hazır hızlarda gezer; format ve sayılar", async () => {
  const s = renderTest(() => <SpeedControlLab />)
  const root = s.get(".lab-bound .m-speed")!
  await s.press(">", root)
  expect(s.sees("hız 1.25 · 1 değişim")).toBe(true)
  expect(s.get('.lab-bound [role="radio"][aria-checked="true"]')!.textContent).toBe("x1.25")
  await s.press("<", root)
  expect(s.sees("hız 1 · 2 değişim")).toBe(true)
})

// Proves the two switches write back through bind:preservePitch and bind:smartSpeed, and that the compact trigger button
// puts the current speed ("1x") in its accessible name.
test("anahtarlar perdeyi ve akıllı hızı değiştirir; kompakt düğme hızı söyler", async () => {
  const s = renderTest(() => <SpeedControlLab />)
  await s.click(s.get('.lab-bound .m-speed-pitch [role="switch"]')!)
  await s.click(s.get('.lab-bound .m-speed-smart [role="switch"]')!)
  expect(s.sees("perde kapalı · akıllı açık")).toBe(true)
  expect(s.get(".lab-compact .m-speed-trigger")!.getAttribute("aria-label")).toContain("1×")
})
