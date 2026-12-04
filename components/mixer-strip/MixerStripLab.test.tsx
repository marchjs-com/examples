import { test, expect, renderTest } from "march/testing"
import { MixerStripLab } from "./MixerStripLab.tsx"

// Tests for MixerStripLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the controlled strip (toggles, fader in dB, insert slots and bypass reporting through callbacks),
// the bound strips writing the studio project (solo, the master's limiter, one send knob per bus) and the compact strip
// (width, show, insertSlots, labels, class). None of them needs sound: without an engine the meter reads `level`.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <MixerStripLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input (here a range slider) and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of MixerStripLab.tsx with MixerStrip's own m-mixer-strip-* classes.

// Proves the controlled toggles: mute and record-arm call their callbacks, the lab writes its state back and the strip
// shows it (is-muted).
test("sessiz ve kayda hazır geri çağrılarla yazılır", async () => {
  const s = renderTest(() => <MixerStripLab />)
  await s.click(".lab-ctl .m-mixer-strip-toggle.is-mute")
  await s.click(".lab-ctl .m-mixer-strip-toggle.is-arm")
  expect(s.get(".lab-ctl-state")!.textContent).toContain("sessiz kayıt")
  expect(s.get(".lab-ctl .m-mixer-strip")!.classList.contains("is-muted")).toBe(true)
})

// Proves the fader works in dB: it is spoken in dB, and moving it to -6 reports a gain of about 0.5 (-6 dB).
test("fader dB ile konuşur ve kazancı yazar", async () => {
  const s = renderTest(() => <MixerStripLab />)
  const fader = '.lab-ctl .m-mixer-strip-fader input[type="range"]'
  expect(s.get(fader)!.getAttribute("aria-valuetext")!).toContain("dB")
  await s.type(fader, "-6")
  expect(s.get(".lab-ctl-state")!.textContent!.startsWith("-6 dB")).toBe(true)
})

// Proves the insert slots: two named by insertName plus one empty slot, the second shown bypassed; the first one's
// bypass reports through onInsertBypass and the empty slot through onInsertClick.
test("araya ekleme yuvaları, atlama ve boş yuva", async () => {
  const s = renderTest(() => <MixerStripLab />)
  const slots = s.all(".lab-ctl .m-mixer-strip-slot")
  expect(slots.length).toBe(3)
  expect(slots[0]!.textContent).toContain("EQ")
  expect(slots[1]!.classList.contains("is-bypassed")).toBe(true)
  await s.click(s.get(".lab-ctl .m-mixer-strip-bypass")!)
  expect(s.get(".lab-ctl-state")!.textContent).toContain("atla 0 true")
  await s.click(s.get(".lab-ctl .m-mixer-strip-slot.is-empty .m-mixer-strip-slot-name")!)
  expect(s.get(".lab-ctl-state")!.textContent).toContain("yuva 2 boş")
})

// Proves the bound strips: one send knob per bus of the project, solo writes the track, the master has no solo but a
// limiter toggle that writes the master settings.
test("bağlı şerit projeye yazar; ana şeritte sınırlayıcı", async () => {
  const s = renderTest(() => <MixerStripLab />)
  expect(s.all(".lab-bound .m-mixer-strip-send").length).toBe(2)
  await s.click('.lab-bound .m-mixer-strip:not(.is-master) .m-mixer-strip-toggle.is-solo')
  expect(s.get(".lab-bound-state")!.textContent).toContain("Gitar solo")
  expect(s.get(".lab-bound .is-master .m-mixer-strip-toggle.is-solo")).toBeFalsy()
  await s.click(".lab-bound .is-master .m-mixer-strip-toggle.is-limiter")
  expect(s.get(".lab-bound-state")!.textContent).toContain("limiter açık")
})

// Proves the compact strip: narrow with its own class, no pan or readout, three insert slots, and the mute toggle named
// and lettered by labels.
test("dar şerit: show, insertSlots, labels, class", async () => {
  const s = renderTest(() => <MixerStripLab />)
  const strip = s.get(".lab-small .m-mixer-strip")!
  expect(strip.classList.contains("is-narrow")).toBe(true)
  expect(strip.classList.contains("my-strip")).toBe(true)
  expect(s.get(".lab-small .m-mixer-strip-pan")).toBeFalsy()
  expect(s.get(".lab-small .m-mixer-strip-readout")).toBeFalsy()
  expect(s.all(".lab-small .m-mixer-strip-slot").length).toBe(3)
  const mute = s.get(".lab-small .m-mixer-strip-toggle.is-mute")!
  expect(mute.getAttribute("aria-label")).toBe("Kapat")
  expect(mute.querySelector(".m-mixer-strip-letter")!.textContent).toBe("K")
})
