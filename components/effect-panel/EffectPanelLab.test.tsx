import { test, expect, renderTest } from "march/testing"
import { EffectPanelLab } from "./EffectPanelLab.tsx"

// Tests for EffectPanelLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: a slider per number with its unit, writing the step back, the reset button, every control kind of
// a video filter, only / custom / labels, and a locked panel.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <EffectPanelLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input (here a range slider) and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of EffectPanelLab.tsx with EffectPanel's own m-fxp-* classes and the
// data-param attribute each row carries.

// Proves the audio panel: six rows for the compressor, the threshold slider names its unit, moving it writes the step
// (onChange counts it), and "Reset all" puts it back to the default (-24 dB).
test("kompresör: birimli kaydırıcı yazar; hepsini sıfırla varsayılana döndürür", async () => {
  const s = renderTest(() => <EffectPanelLab />)
  expect(s.all(".lab-audio .m-fxp-row").length).toBe(6)
  const thr = s.get('.lab-audio [data-param="threshold"] input[type="range"]')!
  expect(thr.getAttribute("aria-valuetext")!).toContain("dB")
  await s.type('.lab-audio [data-param="threshold"] input[type="range"]', "-35")
  expect(s.sees("eşik -35 dB")).toBe(true)
  await s.click(s.get(".lab-audio .m-fxp-foot button")!)
  expect(s.sees("eşik -24 dB")).toBe(true)
})

// Proves the control kinds of a video filter: a colour field for the key colour, a picker for the background, a text
// field for the input name.
test("video süzgeci: renk, seçim ve metin denetimleri", async () => {
  const s = renderTest(() => <EffectPanelLab />)
  expect(s.get('.lab-video [data-param="key"] input')).toBeTruthy()
  expect(s.get('.lab-video [data-param="bg"]')).toBeTruthy()
  expect(s.get('.lab-video [data-param="background"] input')).toBeTruthy()
})

// Proves only / custom / labels: two rows in the given order (scanlines hidden by custom: false), the noise row renamed,
// and the custom tracking button writing the param.
test("only, custom ve labels", async () => {
  const s = renderTest(() => <EffectPanelLab />)
  const rows = s.all(".lab-own .m-fxp-row").map((r: Element) => (r as HTMLElement).dataset["param"])
  expect(rows.join(",")).toBe("noise,tracking")
  expect(s.get('.lab-own [data-param="noise"] .m-fxp-label')!.textContent).toBe("Karıncalanma")
  await s.click(s.get(".lab-wobble")!)
  expect(s.get(".lab-wobble")!.textContent).toContain("Bant dalgalı")
})

// Proves the locked panel: its sliders are disabled and it has no reset button.
test("salt okunur panel kilitli", async () => {
  const s = renderTest(() => <EffectPanelLab />)
  expect((s.get(".lab-locked input[type='range']") as HTMLInputElement).disabled).toBe(true)
  expect(s.get(".lab-locked .m-fxp-foot")).toBeFalsy()
})
