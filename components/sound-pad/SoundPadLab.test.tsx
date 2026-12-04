import { test, expect, renderTest } from "march/testing"
import { SoundPadLab } from "./SoundPadLab.tsx"

// Tests for SoundPadLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the pads (choosing one, onChange, onPlay, its knobs), a knob and the direction picker writing
// bind:params, the WAV export through onExport, and the small board (sounds, preview, download, uiToggle, class).
// The lab's "Ses" switch is off, so its context gives no AudioContext: nothing sounds, every event still fires.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <SoundPadLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.press(key, element): sends a key to an element (here the arrow key that turns a knob).
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of SoundPadLab.tsx with SoundPad's own m-sound-pad-* classes.

// Proves the pads: nine of them with the first one pressed; pressing "pop" chooses it (bind:value, onChange), plays it
// (onPlay) and shows its four knobs (pitch, length, brightness, volume).
test("pede basmak seçer, çalar ve düğmelerini gösterir", async () => {
  const s = renderTest(() => <SoundPadLab />)
  const pads = s.all(".lab-full .m-sound-pad-pad")
  expect(pads.length).toBe(9)
  expect(pads[0]!.getAttribute("aria-pressed")).toBe("true")
  await s.click(pads[2]!)
  expect(s.get(".lab-state")!.textContent).toContain("pop · 1 seçim · çalındı pop")
  expect(pads[2]!.getAttribute("aria-pressed")).toBe("true")
  expect(s.all('.lab-full .m-sound-pad-knobs [role="slider"]').length).toBe(4)
})

// Proves bind:params: an arrow key on the first knob of "whoosh" writes its options, and the direction picker (labels
// up / down) writes direction "down".
test("düğme ve yön seçimi params'a yazar", async () => {
  const s = renderTest(() => <SoundPadLab />)
  await s.press("ArrowRight", s.get('.lab-full .m-sound-pad-knobs [role="slider"]')!)
  expect(s.get(".lab-state")!.textContent).toContain('"whoosh":{"duration"')
  const down = s.all(".lab-full .m-sound-pad-knobs *").filter((e: Element) => e.textContent === "Aşağı").pop()!
  await s.click(down)
  expect(s.get(".lab-state")!.textContent).toContain('"direction":"down"')
})

// Proves the export: the second action button (download) hands a WAV Blob and "whoosh.wav" to onExport.
test("WAV dışa aktarma onExport'a gider", async () => {
  const s = renderTest(() => <SoundPadLab />)
  const actions = s.all(".lab-full .m-sound-pad-actions button")
  expect(actions[0]!.textContent).toContain("Dinle")
  await s.click(actions[1]!)
  expect(s.get(".lab-state")!.textContent).toContain("whoosh.wav audio/wav")
})

// Proves the small board: two pads, no waveform, no download button, no UI sounds switch, its own class.
test("küçük pano: sounds, preview, download, uiToggle, class", async () => {
  const s = renderTest(() => <SoundPadLab />)
  expect(s.all(".lab-small .m-sound-pad-pad").length).toBe(2)
  expect(s.get(".lab-small .m-sound-pad-wave")).toBeFalsy()
  expect(s.all(".lab-small .m-sound-pad-actions button").length).toBe(1)
  expect(s.get(".lab-small .m-sound-pad-ui")).toBeFalsy()
  expect(s.get(".lab-small .m-sound-pad")!.classList.contains("my-pad")).toBe(true)
})
