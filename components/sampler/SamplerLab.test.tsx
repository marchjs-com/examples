import { test, expect, renderTest } from "march/testing"
import { SamplerLab } from "./SamplerLab.tsx"

// Tests for SamplerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the 16 pads and the selected one, hitting a pad from the keyboard (onHit), moving in the 4×4 grid,
// editing the selected pad (bind:pads + onPadsChange), own pads with labels, keys mode, and the locked states. No
// sound is needed: the hits go to an engine that is never started, and the assertions read the DOM.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <SamplerLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.press(key, element): sends a keydown of that key to the element (it bubbles), then lets updates settle.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of SamplerLab.tsx with Sampler's own m-sampler-* classes, the
// data-pad attribute of each pad, its Knobs (role="slider") and the PianoKeys keys (m-piano-key).

// Proves the pad grid: 16 pads, the first one selected (aria-current) and the editor present.
test("16 ped, ilki seçili, düzenleyici var", () => {
  const s = renderTest(() => <SamplerLab />)
  expect(s.all(".lab-main .m-sampler-pad").length).toBe(16)
  expect(s.get('.lab-main [data-pad="0"]')!.getAttribute("aria-current")).toBe("true")
  expect(s.get(".lab-main .m-sampler-editor")).toBeTruthy()
})

// Proves hitting and moving: Enter on pad 3 calls onHit (velocity 0.8 from the keyboard) and selects it; the right
// arrow moves the selection to pad 4.
test("Enter vurur ve seçer; ok tuşu ızgarada gezer", async () => {
  const s = renderTest(() => <SamplerLab />)
  await s.press("Enter", s.get('.lab-main [data-pad="2"]')!)
  expect(s.sees("son vuruş 3 @ 0.8")).toBe(true)
  expect(s.get('.lab-main [data-pad="2"]')!.getAttribute("aria-current")).toBe("true")
  await s.press("ArrowRight", s.get('.lab-main [data-pad="2"]')!)
  expect(s.get('.lab-main [data-pad="3"]')!.getAttribute("aria-current")).toBe("true")
})

// Proves the editor writes the pads: an arrow key on the gain knob of pad 1 changes its gain (bind:pads) once.
test("kazanç düğmesi pedi düzenler", async () => {
  const s = renderTest(() => <SamplerLab />)
  await s.press("ArrowUp", s.get('.lab-main .m-sampler-controls [role="slider"]')!)
  expect(s.sees("1 düzenleme · ped 1 kazanç %101")).toBe(true)
})

// Proves own pads, labels and keyHints: four pads named by labels.pad, no key letters; keys mode shows a keyboard
// instead of pads; readonly and disabled mark the sampler.
test("kendi pedler, klavye kipi, kilitli durumlar", () => {
  const s = renderTest(() => <SamplerLab />)
  expect(s.all(".lab-own .m-sampler-pad").length).toBe(4)
  expect(s.get('.lab-own [data-pad="0"]')!.getAttribute("aria-label")).toContain("Ped 1:")
  expect(s.get(".lab-own .m-sampler-pad-key")!.textContent).toBe("")
  expect(s.all(".lab-keys .m-piano-key").length).toBeGreaterThan(0)
  expect(s.get(".lab-keys .m-sampler-pad")).toBeFalsy()
  expect(s.get(".lab-locked .m-sampler")!.classList.contains("is-locked")).toBe(true)
  expect(s.get(".lab-disabled .m-sampler")!.classList.contains("is-disabled")).toBe(true)
})
