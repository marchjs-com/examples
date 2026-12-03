import { test, expect, renderTest } from "march/testing"
import { JogWheelLab } from "./JogWheelLab.tsx"

// Tests for JogWheelLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the wheel's spoken time, keyboard scrubbing (arrow = one detent, Page = one turn, End), seeking a
// player, and the disabled wheel.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks, presses keys or waits.
// - renderTest(() => <JogWheelLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.press(key, element): sends a key press to an element, then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input (here a range slider) and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of JogWheelLab.tsx with the wheel's role="slider".

// Proves the bound wheel is an accessible slider: valueText says "30 / 245 saniye" (30 of 245 seconds); PageUp scrubs one
// full turn (secondsPerTurn 8, so 30 to 38); End goes to the end (245), which the state line shows as "değer 245" (value 245).
test("çark zamanı söyler; ok tuşu bir çentik (8 sn / 24), Page bir tur sarar", async () => {
  const s = renderTest(() => <JogWheelLab />)
  const wheel = s.get('.lab-bound [role="slider"]')!
  expect(wheel.getAttribute("aria-valuetext")).toBe("30 / 245 saniye")
  await s.press("PageUp", wheel)
  expect(wheel.getAttribute("aria-valuenow")).toBe("38")
  await s.press("End", wheel)
  expect(s.sees("değer 245")).toBe(true)
})

// Proves the wheel drives a player: with secondsPerTurn 4 and 16 detents one ArrowRight is a quarter second, and the
// slider value follows the player's time (0.25).
test("oynatıcıyı sarar: ok tuşu seek eder", async () => {
  const s = renderTest(() => <JogWheelLab />)
  const wheel = s.get('.lab-player [role="slider"]')!
  await s.press("ArrowRight", wheel)
  expect(wheel.getAttribute("aria-valuenow")).toBe("0.25")
})

// Proves a disabled wheel is locked: out of the tab order (tabindex -1) and an arrow key leaves the value at 3.
test("kapalı çark sekme sırasında değil ve sarmaz", async () => {
  const s = renderTest(() => <JogWheelLab />)
  const off = s.get('.lab-jog-off [role="slider"]')!
  expect(off.getAttribute("tabindex")).toBe("-1")
  await s.press("ArrowRight", off)
  expect(off.getAttribute("aria-valuenow")).toBe("3")
})
