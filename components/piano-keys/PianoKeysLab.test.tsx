import { test, expect, renderTest } from "march/testing"
import { PianoKeysLab } from "./PianoKeysLab.tsx"

// Tests for PianoKeysLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the key range and key names, playing a key from the keyboard (onNoteOn with the fixed velocity),
// marked and externally pressed notes, the vertical layout, and a disabled keyboard. No sound is needed: the lab only
// counts the events.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <PianoKeysLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.press(key, element): sends a keydown of that key to the element (it bubbles), then lets updates settle.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of PianoKeysLab.tsx with PianoKeys' own m-piano-key* classes and the
// data-note attribute each key carries.

// Proves from / to and labels.key: C4 to C5 is 13 keys (8 white, 5 black), each named by labels.key.
test("aralık ve tuş adları", () => {
  const s = renderTest(() => <PianoKeysLab />)
  expect(s.all(".lab-basic .m-piano-key").length).toBe(13)
  expect(s.all(".lab-basic .m-piano-key.is-black").length).toBe(5)
  expect(s.get('.lab-basic [data-note="60"]')!.getAttribute("aria-label")).toBe("C4 (60)")
})

// Proves playing from the keyboard: Enter on the focused key calls onNoteOn with its note and the fixed velocity
// (velocity={0.8}), and the key shows as pressed.
test("Enter tuşu çalar: onNoteOn ve aria-pressed", async () => {
  const s = renderTest(() => <PianoKeysLab />)
  const key = s.get('.lab-basic [data-note="64"]')!
  await s.press("Enter", key)
  expect(s.sees("son 64 @ 0.8 · 1 basış")).toBe(true)
  expect(key.getAttribute("aria-pressed")).toBe("true")
})

// Proves highlight and active: five marked keys from the list, three keys pressed from outside.
test("highlight işaretler, active basılı gösterir", () => {
  const s = renderTest(() => <PianoKeysLab />)
  expect(s.all(".lab-scale .m-piano-key.is-marked").length).toBe(5)
  expect(s.all('.lab-active .m-piano-key[aria-pressed="true"]').length).toBe(3)
  expect(s.all(".lab-active .m-piano-key.is-marked").length).toBe(3)
})

// Proves orientation and disabled: the vertical keyboard has its class; the disabled one says so and does not play.
test("dikey düzen ve kapalı klavye", async () => {
  const s = renderTest(() => <PianoKeysLab />)
  expect(s.get(".lab-vertical .m-piano-keys")!.classList.contains("is-vertical")).toBe(true)
  expect(s.get(".lab-disabled .m-piano-keys")!.getAttribute("aria-disabled")).toBe("true")
  await s.press("Enter", s.get('.lab-disabled [data-note="60"]')!)
  expect(s.sees("0 basış")).toBe(true)
})
