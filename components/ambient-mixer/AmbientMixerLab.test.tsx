import { test, expect, renderTest } from "march/testing"
import { AmbientMixerLab } from "./AmbientMixerLab.tsx"

// Tests for AmbientMixerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the tiles (kinds, labels), switching a tile (the mix JSON, onChange, aria-pressed), applying a
// preset, the sleep timer events, and the bare mixer (no presets, master, timer or drawings). The lab's "Ses" switch is
// off, so its context gives no AudioContext: nothing sounds, the mixer still changes its mix.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <AmbientMixerLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of AmbientMixerLab.tsx with AmbientMixer's own m-ambient-* classes
// and the data-kind attribute each tile carries.

// Clicks the deepest element inside `root` whose whole text is `text` (a preset chip, a timer choice).
const byText = (s: ReturnType<typeof renderTest>, root: string, text: string) => s.all(`${root} *`).filter((e: Element) => e.textContent === text).pop()!

// Proves kinds and labels: three tiles in the given order, the rain tile renamed, its slider named by labels.volumeOf.
test("kinds sırası ve labels", async () => {
  const s = renderTest(() => <AmbientMixerLab />)
  const kinds = s.all(".lab-bind .m-ambient-tile").map((t: Element) => (t as HTMLElement).dataset["kind"])
  expect(kinds.join(",")).toBe("rain,forest,white")
  expect(s.get('.lab-bind [data-kind="rain"] .m-ambient-name')!.textContent).toBe("Sağanak")
  expect(s.get('.lab-bind [data-kind="rain"] .m-ambient-level input')!.getAttribute("aria-label")).toBe("Sağanak düzeyi")
})

// Proves a tile switch: pressing it turns the layer on in the mix JSON (bind:mix), counts one onChange and marks the
// switch pressed and the tile on.
test("kutucuk anahtarı karışımı yazar", async () => {
  const s = renderTest(() => <AmbientMixerLab />)
  await s.click('.lab-bind [data-kind="rain"] .m-ambient-switch')
  expect(s.get(".lab-state")!.textContent).toContain("rain açık · 1 değişiklik")
  expect(s.get('.lab-bind [data-kind="rain"] .m-ambient-switch')!.getAttribute("aria-pressed")).toBe("true")
  expect(s.get('.lab-bind [data-kind="rain"]')!.classList.contains("is-on")).toBe(true)
})

// Proves presets and the timer: "Sakin" sets the forest layer; choosing "1 dk" starts the sleep timer (onTimerStart)
// and "Kapalı" cancels it (onTimerCancel).
test("hazır karışım ve uyku zamanlayıcısı", async () => {
  const s = renderTest(() => <AmbientMixerLab />)
  await s.click(byText(s, ".lab-bind .m-ambient-presets", "Sakin"))
  expect(s.get(".lab-state")!.textContent).toContain("forest açık")
  await s.click(byText(s, ".lab-bind .m-ambient-timer", "1 dk"))
  expect(s.get(".lab-state")!.textContent).toContain("zamanlayıcı 1")
  await s.click(byText(s, ".lab-bind .m-ambient-timer", "Kapalı"))
  expect(s.get(".lab-state")!.textContent).toContain("iptal")
})

// Proves the bare mixer: no presets row, no master slider, no timer, no drawings; its own class and title.
test("yalın karıştırıcı", async () => {
  const s = renderTest(() => <AmbientMixerLab />)
  const root = s.get(".lab-bare .m-ambient")!
  expect(root.classList.contains("my-soundscape")).toBe(true)
  expect(root.getAttribute("aria-label")).toBe("Yalın")
  expect(s.get(".lab-bare .m-ambient-presets")).toBeFalsy()
  expect(s.get(".lab-bare .m-ambient-master")).toBeFalsy()
  expect(s.get(".lab-bare .m-ambient-timer")).toBeFalsy()
  expect(s.get(".lab-bare .m-ambient-icon")).toBeFalsy()
  expect(s.all(".lab-bare .m-ambient-tile").length).toBe(2)
})
