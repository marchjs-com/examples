import { test, expect, renderTest } from "march/testing"
import { StepSequencerLab } from "./StepSequencerLab.tsx"

// Tests for StepSequencerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the grid built from the pattern JSON, toggling steps by click and by keyboard (bind:pattern +
// onChange), mute, Play / Stop on the silent wall clock (onPlay), own tracks with parts and labels, and a preset. No
// sound is needed: the lab schedules on wallClock() and its voice only counts.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <StepSequencerLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.press(key, element): sends a keydown of that key to the element (it bubbles), then lets updates settle.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of StepSequencerLab.tsx with StepSequencer's own m-seq-* classes and
// the data-row / data-col attributes each step button carries.

// Proves the grid: seven kit rows of 16 steps; the kick row from parseSteps is on, with its velocity in the label.
test("ızgara desenden kurulur", () => {
  const s = renderTest(() => <StepSequencerLab />)
  expect(s.all(".lab-main .m-seq-row").length).toBe(7)
  expect(s.all(".lab-main .m-seq-step").length).toBe(112)
  const first = s.get('.lab-main .m-seq-step[data-row="kick"][data-col="0"]')!
  expect(first.getAttribute("aria-pressed")).toBe("true")
  expect(first.getAttribute("aria-label")!).toContain("100%")
})

// Proves editing: a click turns a step on (onChange counts it); Enter on it turns it off again; Delete clears a kick.
test("tıklama ve klavye adımları değiştirir", async () => {
  const s = renderTest(() => <StepSequencerLab />)
  const sel = '.lab-main .m-seq-step[data-row="snare"][data-col="4"]'
  await s.click(sel)
  expect(s.get(sel)!.getAttribute("aria-pressed")).toBe("true")
  expect(s.sees("1 düzenleme")).toBe(true)
  await s.press("Enter", s.get(sel)!)
  expect(s.get(sel)!.getAttribute("aria-pressed")).toBe("false")
  await s.press("Delete", s.get('.lab-main .m-seq-step[data-row="kick"][data-col="4"]')!)
  expect(s.get('.lab-main .m-seq-step[data-row="kick"][data-col="4"]')!.getAttribute("aria-pressed")).toBe("false")
})

// Proves mute and Play / Stop: the mute button marks the row; Play starts the silent clock (onPlay), a second press
// stops it.
test("sustur, çal ve durdur", async () => {
  const s = renderTest(() => <StepSequencerLab />)
  await s.click(s.get(".lab-main .m-seq-mute")!)
  expect(s.get(".lab-main .m-seq-row")!.classList.contains("is-muted")).toBe(true)
  await s.click(s.get(".lab-main .m-seq-play")!)
  expect(s.sees("çalıyor")).toBe(true)
  await s.click(s.get(".lab-main .m-seq-play")!)
  expect(s.sees("durdu")).toBe(true)
})

// Proves tracks, parts, labels and preset: three own rows with their names, no tap or swing, the renamed Play
// button and step labels; the Aksak 9/8 preset has 9 steps per row.
test("kendi satırlar, parçalar, etiketler, hazır desen", () => {
  const s = renderTest(() => <StepSequencerLab />)
  expect(s.all(".lab-own .m-seq-row").length).toBe(3)
  expect(s.get(".lab-own .m-seq-tap")).toBeFalsy()
  expect(s.get(".lab-own .m-seq-swing")).toBeFalsy()
  expect(s.get(".lab-own .m-seq-play")!.getAttribute("aria-label")).toBe("Başlat")
  expect(s.get('.lab-own .m-seq-step[data-row="bell"][data-col="0"]')!.getAttribute("aria-label")).toBe("Çan, 1. vuruş")
  expect(s.all(".lab-preset .m-seq-step").length).toBe(7 * 9)
})
