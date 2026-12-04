import { test, expect, renderTest } from "march/testing"
import { SynthLab } from "./SynthLab.tsx"

// Tests for SynthLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the full panel and its scope slot, editing the patch from a knob (onPatchChange), parts / presets
// false / labels, notes from the keyboard (onNoteOn on the silent engine), and the readonly and disabled states. No
// sound is needed: the notes go to an engine that is never started, and the assertions read the DOM.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <SynthLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.press(key, element): sends a keydown of that key to the element (it bubbles), then lets updates settle.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of SynthLab.tsx with Synth's own m-synth-* classes (one section per
// part), its Knobs (role="slider") and the PianoKeys keys (m-piano-key, data-note).

// Proves the full panel: five sections, the preset picker and the scope slot with our node.
test("tam panel: beş bölüm, hazır sesler, görsel yuvası", () => {
  const s = renderTest(() => <SynthLab />)
  expect(s.all(".lab-full .m-synth-section").length).toBe(5)
  expect(s.get(".lab-full .m-synth-presets")).toBeTruthy()
  expect(s.get(".lab-full .m-synth-scope")!.textContent).toContain("canlı")
})

// Proves bind:patch + onPatchChange: an arrow key on the cutoff knob writes the patch back once.
test("düğme yamayı yazar", async () => {
  const s = renderTest(() => <SynthLab />)
  await s.press("ArrowUp", s.get('.lab-full .m-synth-filter [role="slider"]')!)
  expect(s.sees("1 değişiklik")).toBe(true)
})

// Proves parts, presets={false}, labels and class: only the filter section (renamed), no picker, a keyboard; Enter
// on a key calls onNoteOn.
test("parts, presets false, labels; nota olayları", async () => {
  const s = renderTest(() => <SynthLab />)
  expect(s.all(".lab-parts .m-synth-section").length).toBe(1)
  expect(s.get(".lab-parts .m-synth-presets")).toBeFalsy()
  expect(s.get(".lab-parts .m-synth-filter .m-synth-title")!.textContent).toBe("Süzgeç")
  expect(s.get(".lab-parts .m-synth")!.classList.contains("my-synth")).toBe(true)
  await s.press("Enter", s.get('.lab-parts .m-piano-key[data-note="60"]')!)
  expect(s.sees("1 nota başladı")).toBe(true)
})

// Proves the locked states: readonly marks the panel locked; disabled marks it and its keyboard disabled.
test("salt okunur ve kapalı", () => {
  const s = renderTest(() => <SynthLab />)
  expect(s.get(".lab-own .m-synth")!.classList.contains("is-locked")).toBe(true)
  expect(s.get(".lab-disabled .m-synth")!.classList.contains("is-disabled")).toBe(true)
  expect(s.get(".lab-disabled .m-piano-keys")!.getAttribute("aria-disabled")).toBe("true")
})
