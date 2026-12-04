import { test, expect, renderTest } from "march/testing"
import { GranularPadLab } from "./GranularPadLab.tsx"

// Tests for GranularPadLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the XY pad as a named slider with its own spoken value, keys moving position and density through
// bind:params, the freeze switch and the knobs, and the parts that can be turned off.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <GranularPadLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.press(key, target): sends a key to an element, then lets the updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of GranularPadLab.tsx with GranularPad's own m-granular-* classes.
// No sound: the pad under test has no audio context (context={() => null}) and nothing presses Play.

// Proves the pad's accessibility: a slider named by labels, with our role description and spoken value.
test("XY ped: adlı kaydırıcı ve okunan değer", () => {
  const s = renderTest(() => <GranularPadLab />)
  const pad = s.get(".lab-bind .m-granular-xy")!
  expect(pad.getAttribute("role")).toBe("slider")
  expect(pad.getAttribute("aria-roledescription")).toBe("XY ped")
  expect(pad.getAttribute("aria-label")).toBe("Tane pedi")
  expect(pad.getAttribute("aria-valuenow")).toBe("30")
  expect(pad.getAttribute("aria-valuetext")).toBe("Konum yüzde 30, saniyede 18 tane")
})

// Proves the keys and bind:params: Right moves the position by 1 %, Up adds a grain per second, End jumps to the end.
test("tuşlar konum ve yoğunluğu yazar", async () => {
  const s = renderTest(() => <GranularPadLab />)
  const pad = s.get(".lab-bind .m-granular-xy")!
  await s.press("ArrowRight", pad)
  await s.press("ArrowUp", pad)
  expect(s.get(".lab-bind-state")!.textContent).toContain("konum 31 · yoğunluk 19")
  await s.press("End", pad)
  expect(pad.getAttribute("aria-valuenow")).toBe("100")
})

// Proves the freeze switch and the knobs: four knobs, and the switch marks the pad frozen.
test("dondurma anahtarı ve düğmeler", async () => {
  const s = renderTest(() => <GranularPadLab />)
  expect(s.all(".lab-bind .m-knob-dial").length).toBe(4)
  expect(s.get(".lab-bind .m-granular")!.classList.contains("is-frozen")).toBe(false)
  await s.click(".lab-bind .m-granular-freeze [role=switch]")
  expect(s.get(".lab-bind .m-granular")!.classList.contains("is-frozen")).toBe(true)
})

// Proves the parts off: no knobs, no freeze switch, no particle canvas; own class; density starts at the top (80).
test("kapatılan parçalar", () => {
  const s = renderTest(() => <GranularPadLab />)
  expect(s.get(".lab-off .m-knob-dial")).toBeFalsy()
  expect(s.get(".lab-off .m-granular-freeze")).toBeFalsy()
  expect(s.get(".lab-off .m-granular-particles")).toBeFalsy()
  expect(s.get(".lab-off .my-grains")).toBeTruthy()
  expect(s.get(".lab-off .m-granular-xy")!.getAttribute("aria-valuetext")!).toContain("80")
})
