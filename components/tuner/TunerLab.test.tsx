import { test, expect, renderTest } from "march/testing"
import { TunerLab } from "./TunerLab.tsx"

// Tests for TunerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the strings of an instrument with their names and the reference, own presets in the picker, the
// Start / Stop toggle with its own labels, and the display and parts switches.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <TunerLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of TunerLab.tsx with Tuner's own m-tuner-* classes. No microphone and
// no sound: every tuner listens to a number source, and nothing waits for a pitch to be detected.

// Proves instrument and names: the guitar's six open strings in English names, and the reference field at 432 Hz.
test("gitar telleri ve La4 referansı", () => {
  const s = renderTest(() => <TunerLab />)
  const strings = s.all(".lab-guitar .m-tuner-string").map((e: Element) => e.textContent)
  expect(strings.join(" ")).toBe("E2 A2 D3 G3 B3 E4")
  expect((s.get(".lab-guitar .m-tuner-ref input") as HTMLInputElement).value).toContain("432")
})

// Proves instruments: the picker lists only our two presets; picking the second shows its strings in solfège.
test("kendi hazır ayarları seçicide", async () => {
  const s = renderTest(() => <TunerLab />)
  const radios = s.all(".lab-own .m-tuner-inst [role=radio]")
  expect(radios.map((r: Element) => r.textContent).join(",")).toBe("Cura,Divan sazı")
  expect(s.all(".lab-own .m-tuner-string").map((e: Element) => e.textContent).join(" ")).toBe("Re4 La4 Re5")
  await s.click(radios[1]!)
  expect(s.all(".lab-own .m-tuner-string").map((e: Element) => e.textContent).join(" ")).toBe("La2 Re3 Sol3")
})

// Proves the Start / Stop toggle and labels: pressing it flips aria-pressed and swaps the text between our labels.
test("Dinle / Bırak düğmesi aria-pressed ile", async () => {
  const s = renderTest(() => <TunerLab />)
  const btn = () => s.get(".lab-num .m-tuner-start")!
  const was = btn().getAttribute("aria-pressed")
  await s.click(btn())
  expect(btn().getAttribute("aria-pressed")).toBe(was === "true" ? "false" : "true")
  expect(btn().textContent).toContain(was === "true" ? "Dinle" : "Bırak")
})

// Proves display and parts: needle only (no strobe), strobe only (no gauge), and the parts that were turned off.
test("display ve parts", () => {
  const s = renderTest(() => <TunerLab />)
  expect(s.get(".lab-guitar .m-tuner-gauge")).toBeTruthy()
  expect(s.get(".lab-guitar .m-tuner-strobe")).toBeFalsy()
  expect(s.get(".lab-own .m-tuner-strobe")).toBeTruthy()
  expect(s.get(".lab-own .m-tuner-gauge")).toBeFalsy()
  expect(s.get(".lab-own .my-tuner")).toBeTruthy()
  for (const part of [".m-tuner-freq", ".m-tuner-inst", ".m-tuner-ref", ".m-tuner-start"]) expect(s.get(`.lab-parts ${part}`)).toBeFalsy()
  expect(s.all(".lab-parts .m-tuner-string").length).toBe(4)
})
