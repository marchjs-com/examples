import { test, expect, renderTest } from "march/testing"
import { MetronomeLab } from "./MetronomeLab.tsx"

// Tests for MetronomeLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the tempo through bind:bpm and the nudge buttons, the signature and grouping pickers, own accents
// and parts, and a silent metronome that starts and stops.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <MetronomeLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of MetronomeLab.tsx with Metronome's own m-metro-* classes. Nothing
// here needs sound: the metronomes under test run on a silent wall clock (context={null}) or are never started.

// Proves bind:bpm and onChange: the nudge buttons (named by labels) move the tempo by one; the readout and the bound
// state follow.
test("tempo: Hızlan / Yavaşla düğmeleri bind:bpm'i yazar", async () => {
  const s = renderTest(() => <MetronomeLab />)
  expect(s.get(".lab-bind .m-metro-bpm")!.textContent).toBe("100")
  await s.click('.lab-bind button[aria-label="Hızlan"]')
  await s.click('.lab-bind button[aria-label="Hızlan"]')
  expect(s.get(".lab-bind .m-metro-bpm")!.textContent).toBe("102")
  await s.click('.lab-bind button[aria-label="Yavaşla"]')
  expect(s.get(".lab-bind-state")!.textContent).toBe("101 BPM · 3 değişiklik")
})

// Proves the signature picker: 9/8 draws nine dots with aksak accents (2+2+2+3: three group starts) and offers its
// three groupings.
test("ölçü: 9/8 dokuz nokta ve aksak vurgular", async () => {
  const s = renderTest(() => <MetronomeLab />)
  expect(s.all(".lab-silent .m-metro-dot").length).toBe(4)
  const nine = s.all(".lab-silent .m-metro-sig [role=radio]").find((b: Element) => b.textContent === "9/8")!
  await s.click(nine)
  expect(s.all(".lab-silent .m-metro-dot").length).toBe(9)
  expect(s.all(".lab-silent .m-metro-dot.is-group").length).toBe(3)
  expect(s.all(".lab-silent .m-metro-group [role=radio]").length).toBe(3)
})

// Proves own accents and parts: 7/8 with two strong and one medium beat; no knob, tap or signature picker; own class.
test("kendi vurguları ve kapatılan parçalar", () => {
  const s = renderTest(() => <MetronomeLab />)
  expect(s.all(".lab-own .m-metro-dot").length).toBe(7)
  expect(s.all(".lab-own .m-metro-dot.is-down").length).toBe(2)
  expect(s.all(".lab-own .m-metro-dot.is-group").length).toBe(1)
  expect(s.get(".lab-own .m-metro-knob")).toBeFalsy()
  expect(s.get(".lab-own .m-metro-tap")).toBeFalsy()
  expect(s.get(".lab-own .m-metro-sig")).toBeFalsy()
  expect(s.get(".lab-own .my-metronome")).toBeTruthy()
})

// Proves the silent metronome: sound starts off (aria-pressed false); play toggles aria-pressed and calls onPlay.
test("sessiz metronom başlar ve durur", async () => {
  const s = renderTest(() => <MetronomeLab />)
  expect(s.get(".lab-silent .m-metro-sound")!.getAttribute("aria-pressed")).toBe("false")
  await s.click(".lab-silent .m-metro-play")
  expect(s.get(".lab-silent .m-metro-play")!.getAttribute("aria-pressed")).toBe("true")
  expect(s.get(".lab-silent-state")!.textContent).toContain("çalıyor")
  await s.click(".lab-silent .m-metro-play")
  expect(s.get(".lab-silent-state")!.textContent).toContain("durdu")
})
