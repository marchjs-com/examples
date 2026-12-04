import { test, expect, renderTest } from "march/testing"
import { MediaTimelineLab } from "./MediaTimelineLab.tsx"

// Tests for MediaTimelineLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the grid and its rows (with labels, class, renderLane, clipBadges and onReady), tools from the
// keyboard with an own keymap, a track toggle that edits the project, and a timeline with every part switched off.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <MediaTimelineLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of MediaTimelineLab.tsx with MediaTimeline's own m-mtl-* classes.

// A key press on the grid, as a keyboard user makes it.
const press = (el: Element, key: string) => el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }))

// Proves the structure: one grid named by labels.timeline with a row per track, class on the root, the "notes" lane
// drawn by renderLane, the speed badge of clipBadges, and onReady ran.
test("ızgara: izler satır, kendi şerit, rozet, class, onReady", async () => {
  const s = renderTest(() => <MediaTimelineLab />)
  await s.flush()
  const grid = s.get(".lab-main .m-mtl-grid")!
  expect(grid.getAttribute("role")).toBe("grid")
  expect(grid.getAttribute("aria-label")).toBe("Lab zaman çizelgesi")
  expect(s.all(".lab-main .m-mtl-lane[role=row]").length).toBe(4)
  expect(s.get(".lab-main .m-mtl.my-timeline")).toBeTruthy()
  expect(s.get(".lab-main .my-lane")).toBeTruthy()
  expect(s.get(".lab-main .m-mtl-badges")!.textContent).toContain("2×")
  expect(s.sees("hazır")).toBe(true)
})

// Proves the tool keys and keymap: B picks the blade (bind:tool writes it back, the root gets is-tool-blade), while H
// was turned off with keymap={{ toolHand: false }} and changes nothing.
test("araç tuşları: B bıçak, kapatılan H bir şey yapmaz", async () => {
  const s = renderTest(() => <MediaTimelineLab />)
  const grid = s.get(".lab-main .m-mtl-grid")!
  press(grid, "b")
  await s.flush()
  expect(s.sees("araç blade")).toBe(true)
  expect(s.get(".lab-main .m-mtl")!.classList.contains("is-tool-blade")).toBe(true)
  press(grid, "h")
  await s.flush()
  expect(s.sees("araç blade")).toBe(true)
})

// Proves a track toggle edits the project: the first header's mute button becomes pressed and the header is muted.
test("iz düğmesi: sessize al basılı olur", async () => {
  const s = renderTest(() => <MediaTimelineLab />)
  const mute = s.get(".lab-main .m-mtl-head .m-mtl-toggle.is-muted")!
  expect(mute.getAttribute("aria-pressed")).toBe("false")
  await s.click(mute)
  expect(s.get(".lab-main .m-mtl-head .m-mtl-toggle.is-muted")!.getAttribute("aria-pressed")).toBe("true")
  expect(s.get(".lab-main .m-mtl-head")!.classList.contains("is-muted")).toBe(true)
})

// Proves parts switch off: no toolbar, ruler, headers or markers, and renderClip drew every clip's inside.
test("çıplak: parçalar kapalı, renderClip her klipte", async () => {
  const s = renderTest(() => <MediaTimelineLab />)
  await s.flush()
  expect(s.get(".lab-bare .m-mtl-toolbar")).toBeFalsy()
  expect(s.get(".lab-bare .m-mtl-ruler")).toBeFalsy()
  expect(s.get(".lab-bare .m-mtl-head")).toBeFalsy()
  expect(s.get(".lab-bare .m-mtl-marker")).toBeFalsy()
  expect(s.all(".lab-bare .my-clip").length).toBe(4)
})
