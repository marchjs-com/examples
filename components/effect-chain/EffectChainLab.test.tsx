import { test, expect, renderTest } from "march/testing"
import { EffectChainLab } from "./EffectChainLab.tsx"

// Tests for EffectChainLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the rows of a chain, editing a param through the open row's panel, reordering with the arrow
// buttons, bypass, the A / B switch, the flashing mark on a video filter, and a locked (readonly) rack.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <EffectChainLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input (here a range slider) and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of EffectChainLab.tsx with EffectChain's own m-fxc-* classes.

// Proves the rows follow the value and the open row edits it: two rows (compressor, delay), the compressor open with its
// panel, and moving its threshold slider writes the chain (onChange counts the edit).
test("satırlar zinciri gösterir; açık satırın paneli parametreyi yazar", async () => {
  const s = renderTest(() => <EffectChainLab />)
  expect(s.all(".lab-audio .m-fxc-row").length).toBe(2)
  expect(s.get(".lab-audio .m-fxc-row")!.classList.contains("is-open")).toBe(true)
  await s.type('.lab-audio [data-param="threshold"] input[type="range"]', "-40")
  expect(s.sees("1 değişiklik")).toBe(true)
})

// Proves reordering and bypass: "move down" on the first row swaps the two steps; the row's switch turns a step off and
// the row is marked bypassed.
test("aşağı taşı sırayı değiştirir; anahtar adımı kapatır", async () => {
  const s = renderTest(() => <EffectChainLab />)
  await s.click(s.get(".lab-audio .m-fxc-row .m-row-tool-down")!)
  expect(s.sees("delay → compressor")).toBe(true)
  await s.click(s.get('.lab-audio .m-fxc-row [role="switch"]')!)
  expect(s.get(".lab-audio .m-fxc-row")!.classList.contains("is-bypassed")).toBe(true)
})

// Proves A / B: choosing B reports the side through onAb.
test("A / B tarafı değişir", async () => {
  const s = renderTest(() => <EffectChainLab />)
  const b = s.all('.lab-audio .m-fxc-ab [role="radio"]').find((r: Element) => r.textContent === "B")!
  await s.click(b)
  expect(s.sees("taraf b")).toBe(true)
})

// Proves the video rack: three filters named by labels.effect (upper case), the strobe row marked as flashing; the
// readonly rack has its remove buttons disabled.
test("video süzgeçleri; yanıp sönen işaretli; salt okunur kilitli", async () => {
  const s = renderTest(() => <EffectChainLab />)
  expect(s.all(".lab-video .m-fxc-row").length).toBe(3)
  expect(s.get(".lab-video .m-fxc-name")!.textContent).toBe("VHS")
  expect(s.all(".lab-video .m-fxc-row")[2]!.classList.contains("is-flashing")).toBe(true)
  expect((s.get(".lab-locked .m-row-tool-remove") as HTMLButtonElement).disabled).toBe(true)
})
